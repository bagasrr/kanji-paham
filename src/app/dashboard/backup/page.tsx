'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  Database,
  DatabaseBackup,
  Download,
  FileArchive,
  FileJson,
  FileText,
  Loader2,
  RefreshCw,
  ShieldAlert,
  Users,
  Volume2,
  X,
} from 'lucide-react'
import { useToast } from '@/components/Toast'
import type { AudioManifestEntry, BackupScope, BackupSummaryCounts } from '@/lib/backup'
import { buildStoreZip, type ZipInputFile } from '@/lib/zip'

const ZIP_BATCH_SIZE = 200
const FETCH_CONCURRENCY = 6

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

interface AudioDownloadState {
  running: boolean
  done: number
  total: number
  failed: number
  currentBatch: number
  totalBatches: number
}

export default function AdminBackupPage() {
  const { showToast } = useToast()

  const [summary, setSummary] = useState<BackupSummaryCounts | null>(null)
  const [manifestFiles, setManifestFiles] = useState<AudioManifestEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [downloadingScope, setDownloadingScope] = useState<BackupScope | null>(null)
  const [downloadingManifest, setDownloadingManifest] = useState(false)
  const [selectedFolder, setSelectedFolder] = useState<string>('all')
  const [audioProgress, setAudioProgress] = useState<AudioDownloadState | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const loadBackupData = useCallback(async () => {
    setLoading(true)
    try {
      const [sumRes, manRes] = await Promise.all([
        fetch('/api/admin/backup/summary'),
        fetch('/api/admin/backup/audio-manifest'),
      ])
      if (sumRes.ok) {
        const sumData = (await sumRes.json()) as { summary: BackupSummaryCounts }
        setSummary(sumData.summary)
      }
      if (manRes.ok) {
        const manData = (await manRes.json()) as { files: AudioManifestEntry[] }
        setManifestFiles(manData.files ?? [])
      }
    } catch {
      showToast('Gagal memuat ringkasan data backup.', 'error')
    } finally {
      setLoading(false)
    }
  }, [showToast])

  useEffect(() => {
    const id = window.setTimeout(() => {
      void loadBackupData()
    }, 0)
    return () => window.clearTimeout(id)
  }, [loadBackupData])

  const folderCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const f of manifestFiles) {
      map.set(f.folder, (map.get(f.folder) ?? 0) + 1)
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1])
  }, [manifestFiles])

  const filteredAudioFiles = useMemo(() => {
    if (selectedFolder === 'all') return manifestFiles
    return manifestFiles.filter((f) => f.folder === selectedFolder)
  }, [manifestFiles, selectedFolder])

  async function handleDownloadDatabase(scope: BackupScope) {
    setDownloadingScope(scope)
    try {
      const res = await fetch(`/api/admin/backup/database?scope=${scope}`)
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string }
        showToast(err.error || 'Gagal mengunduh backup database.', 'error')
        return
      }
      const blob = await res.blob()
      const dateSlug = new Date().toISOString().slice(0, 10)
      triggerBlobDownload(blob, `kanjipaham-backup-${scope}-${dateSlug}.json`)
      showToast(`Backup database (${scope}) berhasil diunduh.`, 'success')
    } catch {
      showToast('Terjadi kesalahan saat mengunduh backup database.', 'error')
    } finally {
      setDownloadingScope(null)
    }
  }

  async function handleDownloadManifest() {
    setDownloadingManifest(true)
    try {
      const res = await fetch('/api/admin/backup/audio-manifest?download=1')
      if (!res.ok) {
        showToast('Gagal mengunduh daftar file voice.', 'error')
        return
      }
      const blob = await res.blob()
      const dateSlug = new Date().toISOString().slice(0, 10)
      triggerBlobDownload(blob, `kanjipaham-audio-manifest-${dateSlug}.json`)
      showToast('Daftar file voice berhasil diunduh.', 'success')
    } catch {
      showToast('Terjadi kesalahan saat mengunduh daftar voice.', 'error')
    } finally {
      setDownloadingManifest(false)
    }
  }

  async function handleDownloadAudioZip() {
    if (filteredAudioFiles.length === 0) {
      showToast('Tidak ada file voice untuk diunduh.', 'error')
      return
    }

    const controller = new AbortController()
    abortRef.current = controller
    const dateSlug = new Date().toISOString().slice(0, 10)
    const totalFiles = filteredAudioFiles.length
    const totalBatches = Math.ceil(totalFiles / ZIP_BATCH_SIZE)

    let totalDone = 0
    let totalFailed = 0

    setAudioProgress({
      running: true,
      done: 0,
      total: totalFiles,
      failed: 0,
      currentBatch: 1,
      totalBatches,
    })

    try {
      for (let batchIdx = 0; batchIdx < totalBatches; batchIdx++) {
        if (controller.signal.aborted) break
        const slice = filteredAudioFiles.slice(
          batchIdx * ZIP_BATCH_SIZE,
          (batchIdx + 1) * ZIP_BATCH_SIZE
        )
        const zipInputs: ZipInputFile[] = []
        let cursor = 0

        const worker = async () => {
          while (cursor < slice.length && !controller.signal.aborted) {
            const idx = cursor++
            const entry = slice[idx]
            try {
              const res = await fetch(entry.url, { signal: controller.signal })
              if (!res.ok) throw new Error('fetch failed')
              const buf = new Uint8Array(await res.arrayBuffer())
              zipInputs.push({ name: entry.path, data: buf })
            } catch {
              if (!controller.signal.aborted) totalFailed += 1
            } finally {
              if (!controller.signal.aborted) {
                totalDone += 1
                setAudioProgress({
                  running: true,
                  done: totalDone,
                  total: totalFiles,
                  failed: totalFailed,
                  currentBatch: batchIdx + 1,
                  totalBatches,
                })
              }
            }
          }
        }

        await Promise.all(
          Array.from({ length: Math.min(FETCH_CONCURRENCY, slice.length) }, () => worker())
        )

        if (controller.signal.aborted) break
        if (zipInputs.length > 0) {
          const manifestJson = JSON.stringify(
            { exportedAt: new Date().toISOString(), batch: batchIdx + 1, totalBatches, files: slice },
            null,
            2
          )
          zipInputs.push({
            name: '_manifest.json',
            data: new TextEncoder().encode(manifestJson),
          })
          const zipBlob = buildStoreZip(zipInputs)
          const partSuffix = totalBatches > 1 ? `-part${batchIdx + 1}of${totalBatches}` : ''
          const folderSuffix = selectedFolder === 'all' ? '' : `-${selectedFolder}`
          triggerBlobDownload(
            zipBlob,
            `kanjipaham-voice${folderSuffix}-${dateSlug}${partSuffix}.zip`
          )
        }
      }

      if (controller.signal.aborted) {
        showToast('Unduhan backup voice dibatalkan.', 'info')
      } else if (totalFailed > 0) {
        showToast(
          `Backup voice selesai: ${totalDone - totalFailed} file berhasil, ${totalFailed} gagal diunduh.`,
          'info'
        )
      } else {
        showToast(`Backup ${totalDone} file voice berhasil dikemas ke ZIP.`, 'success')
      }
    } catch {
      showToast('Terjadi kesalahan saat mengemas file voice.', 'error')
    } finally {
      abortRef.current = null
      setAudioProgress(null)
    }
  }

  const dbScopes: Array<{
    scope: BackupScope
    title: string
    desc: string
    badge: string
    icon: typeof Database
  }> = [
    {
      scope: 'all',
      title: 'Full Database Snapshot',
      desc: 'Seluruh tabel kurikulum, soal, audio URL, dan data progres pengguna untuk migrasi atau pemulihan penuh.',
      badge: 'Direkomendasikan',
      icon: DatabaseBackup,
    },
    {
      scope: 'kanji',
      title: 'Kanji, Level & Vocab',
      desc: 'Level, SubLevel, Kanji, Vocab (termasuk contoh kalimat & soundHooks), dan Radical.',
      badge: summary ? `${summary.kanjis} Kanji · ${summary.vocabs} Vocab` : 'Kanji & Vocab',
      icon: BookOpen,
    },
    {
      scope: 'exams',
      title: 'Dokkai & Bank Soal',
      desc: 'DokkaiPassage, DokkaiQuestion, VocabExamQuestion, CustomQuestionBank, dan CustomQuestion.',
      badge: summary
        ? `${summary.dokkaiPassages} Dokkai · ${summary.vocabExamQuestions + summary.customQuestions} Soal`
        : 'Dokkai & Soal',
      icon: FileText,
    },
    {
      scope: 'users',
      title: 'User, Progres & Riwayat Kuis',
      desc: 'User (tanpa password hash), UserProgress, QuizAttempt, QuizAnswer, WeakKanji, dan TeacherApplication.',
      badge: summary ? `${summary.users} User · ${summary.quizAttempts} Attempt` : 'User & Progres',
      icon: Users,
    },
  ]

  const progressPercent =
    audioProgress && audioProgress.total > 0
      ? Math.round((audioProgress.done / audioProgress.total) * 100)
      : 0

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#800020]/10 text-[#800020] dark:text-[#F28482]">
            <DatabaseBackup size={12} /> Khusus Admin
          </span>
          <h1 className="text-2xl font-bold mt-1">Backup Database & Voice</h1>
          <p className="text-sm text-text-muted mt-0.5">
            Unduh snapshot JSON database dan arsip file audio untuk pemulihan atau pindah database.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadBackupData()}
          disabled={loading}
          className="self-start sm:self-auto px-4 py-2.5 rounded-xl border border-border-color bg-surface hover:bg-card-muted text-xs font-bold flex items-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Muat Ulang Ringkasan
        </button>
      </div>

      {/* Security Notice */}
      <div className="rounded-2xl border border-amber-300/80 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
        <ShieldAlert size={16} className="shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          Demi keamanan, hash kata sandi dan token sesi/OAuth tidak pernah disertakan ke dalam file backup. Simpan file backup di lokasi pribadi yang aman.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          {
            label: 'Kanji & Vocab',
            value: summary ? `${summary.kanjis} / ${summary.vocabs}` : '—',
            sub: summary ? `${summary.levels} Level · ${summary.subLevels} Sub-Level` : 'Memuat...',
            icon: BookOpen,
          },
          {
            label: 'Dokkai & Soal',
            value: summary ? `${summary.dokkaiPassages} / ${summary.vocabExamQuestions + summary.customQuestions}` : '—',
            sub: summary ? `${summary.dokkaiQuestions} Pertanyaan Dokkai` : 'Memuat...',
            icon: FileText,
          },
          {
            label: 'User & Aktivitas',
            value: summary ? `${summary.users}` : '—',
            sub: summary ? `${summary.userProgress} Progres · ${summary.quizAttempts} Kuis` : 'Memuat...',
            icon: Users,
          },
          {
            label: 'File Voice / Audio',
            value: loading ? '—' : `${manifestFiles.length}`,
            sub: summary ? `${summary.audioReferences} referensi audio di DB` : 'Memuat...',
            icon: Volume2,
          },
        ].map(({ label, value, sub, icon: Icon }) => (
          <div
            key={label}
            className="p-4 rounded-2xl border border-border-color bg-surface shadow-sm space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2 text-text-muted">
              <span className="text-xs font-semibold">{label}</span>
              <Icon size={15} className="text-[#800020] dark:text-[#F28482]" />
            </div>
            {loading ? (
              <div className="h-7 w-24 rounded-lg bg-card-muted animate-pulse" />
            ) : (
              <p className="text-xl font-bold tracking-tight">{value}</p>
            )}
            <p className="text-[11px] text-text-muted truncate">{sub}</p>
          </div>
        ))}
      </div>

      {/* Database Backup Section */}
      <section className="rounded-2xl border border-border-color bg-surface p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#800020]/10 text-[#800020] dark:text-[#F28482] flex items-center justify-center shrink-0">
            <FileJson size={18} />
          </div>
          <div>
            <h2 className="text-base font-bold">Backup Database (JSON)</h2>
            <p className="text-xs text-text-muted">
              Struktur JSON terurut sesuai relasi foreign key sehingga siap di-inject ulang ke database lain.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {dbScopes.map(({ scope, title, desc, badge, icon: Icon }) => {
            const busy = downloadingScope === scope
            return (
              <div
                key={scope}
                className="p-4 rounded-2xl border border-border-color bg-background/60 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <Icon size={16} className="text-[#800020] dark:text-[#F28482]" />
                      <span>{title}</span>
                    </div>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-card-muted text-text-muted shrink-0">
                      {badge}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted leading-relaxed">{desc}</p>
                </div>

                <button
                  type="button"
                  disabled={downloadingScope !== null}
                  onClick={() => void handleDownloadDatabase(scope)}
                  className={`w-full sm:w-auto self-start px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer transition-colors ${
                    scope === 'all'
                      ? 'bg-[#800020] hover:bg-[#660019] text-white'
                      : 'border border-border-color bg-surface hover:bg-card-muted text-text-main'
                  }`}
                >
                  {busy ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                  {busy ? 'Menyiapkan JSON...' : 'Download JSON'}
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Voice / Audio Backup Section */}
      <section className="rounded-2xl border border-border-color bg-surface p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#800020]/10 text-[#800020] dark:text-[#F28482] flex items-center justify-center shrink-0">
              <FileArchive size={18} />
            </div>
            <div>
              <h2 className="text-base font-bold">Backup File Voice / Audio (.zip)</h2>
              <p className="text-xs text-text-muted">
                Mengemas audio Kanji/Vocab, Dokkai, dan Soal langsung di browser (otomatis dipecah per {ZIP_BATCH_SIZE} file jika banyak).
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={downloadingManifest || loading}
            onClick={() => void handleDownloadManifest()}
            className="self-start sm:self-auto px-3.5 py-2 rounded-xl border border-border-color bg-background hover:bg-card-muted text-xs font-bold flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shrink-0"
          >
            {downloadingManifest ? <Loader2 size={14} className="animate-spin" /> : <FileJson size={14} />}
            Download Manifest URL
          </button>
        </div>

        {/* Folder filter chips */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={Boolean(audioProgress?.running)}
            onClick={() => setSelectedFolder('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
              selectedFolder === 'all'
                ? 'bg-[#800020] border-[#800020] text-white'
                : 'border-border-color bg-background hover:bg-card-muted text-text-main'
            }`}
          >
            Semua ({manifestFiles.length})
          </button>
          {folderCounts.map(([folder, count]) => (
            <button
              key={folder}
              type="button"
              disabled={Boolean(audioProgress?.running)}
              onClick={() => setSelectedFolder(folder)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                selectedFolder === folder
                  ? 'bg-[#800020] border-[#800020] text-white'
                  : 'border-border-color bg-background hover:bg-card-muted text-text-main'
              }`}
            >
              {folder} ({count})
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        {audioProgress && (
          <div className="rounded-xl border border-border-color bg-background p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold flex items-center gap-2">
                <Loader2 size={14} className="animate-spin text-[#800020]" />
                Mengunduh {audioProgress.done} / {audioProgress.total} file voice
                {audioProgress.totalBatches > 1
                  ? ` (Batch ${audioProgress.currentBatch}/${audioProgress.totalBatches})`
                  : ''}
              </span>
              <button
                type="button"
                onClick={() => abortRef.current?.abort()}
                className="px-2.5 py-1 rounded-lg border border-border-color hover:bg-card-muted text-[11px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <X size={12} /> Batal
              </button>
            </div>
            <div className="w-full h-2 rounded-full bg-card-muted overflow-hidden">
              <div
                className="h-full bg-[#800020] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {audioProgress.failed > 0 && (
              <p className="text-[11px] text-amber-700 dark:text-amber-300">
                {audioProgress.failed} file dilewati karena gagal diakses.
              </p>
            )}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={loading || filteredAudioFiles.length === 0 || Boolean(audioProgress?.running)}
            onClick={() => void handleDownloadAudioZip()}
            className="px-4 py-2.5 rounded-xl bg-[#800020] hover:bg-[#660019] text-white text-xs font-bold flex items-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {audioProgress?.running ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <FileArchive size={14} />
            )}
            Download {filteredAudioFiles.length} File Voice (.zip)
          </button>
          <span className="text-xs text-text-muted">
            Setiap arsip ZIP menyertakan <code>_manifest.json</code> berisi pemetaan URL dan relasi data.
          </span>
        </div>
      </section>
    </div>
  )
}
