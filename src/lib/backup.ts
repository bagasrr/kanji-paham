import { prisma } from '@/lib/prisma'
import { getSupabaseStorageConfig } from '@/lib/audio-storage'

export type BackupScope = 'all' | 'kanji' | 'exams' | 'users'

export interface BackupSummaryCounts {
  levels: number
  subLevels: number
  kanjis: number
  vocabs: number
  radicals: number
  dokkaiPassages: number
  dokkaiQuestions: number
  vocabExamQuestions: number
  customQuestionBanks: number
  customQuestions: number
  users: number
  userProgress: number
  quizResults: number
  quizAttempts: number
  quizAnswers: number
  weakKanji: number
  teacherApplications: number
  audioReferences: number
}

export interface AudioManifestEntry {
  url: string
  path: string
  folder: string
  source: 'vocab' | 'vocab_example' | 'dokkai' | 'vocab_exam' | 'custom_question' | 'storage'
  refId: string
  label: string
  sizeBytes?: number
}

interface VocabExampleJson {
  ja?: string
  audioUrl?: string
}

/**
 * Return live row counts across all backup-eligible database tables and audio URL references.
 */
export async function getBackupSummary(): Promise<BackupSummaryCounts> {
  const [
    levels,
    subLevels,
    kanjis,
    vocabs,
    radicals,
    dokkaiPassages,
    dokkaiQuestions,
    vocabExamQuestions,
    customQuestionBanks,
    customQuestions,
    users,
    userProgress,
    quizResults,
    quizAttempts,
    quizAnswers,
    weakKanji,
    teacherApplications,
    vocabAudioRows,
    dokkaiAudioCount,
    vocabExamAudioCount,
    customQAudioCount,
  ] = await Promise.all([
    prisma.level.count(),
    prisma.subLevel.count(),
    prisma.kanji.count(),
    prisma.vocab.count(),
    prisma.radical.count(),
    prisma.dokkaiPassage.count(),
    prisma.dokkaiQuestion.count(),
    prisma.vocabExamQuestion.count(),
    prisma.customQuestionBank.count(),
    prisma.customQuestion.count(),
    prisma.user.count(),
    prisma.userProgress.count(),
    prisma.quizResult.count(),
    prisma.quizAttempt.count(),
    prisma.quizAnswer.count(),
    prisma.weakKanji.count(),
    prisma.teacherApplication.count(),
    prisma.vocab.findMany({
      select: { audioUrl: true, examples: true },
    }),
    prisma.dokkaiPassage.count({ where: { audioUrl: { not: null } } }),
    prisma.vocabExamQuestion.count({ where: { audioUrl: { not: null } } }),
    prisma.customQuestion.count({ where: { audioUrl: { not: null } } }),
  ])

  let vocabAudioCount = 0
  for (const row of vocabAudioRows) {
    if (row.audioUrl) vocabAudioCount += 1
    if (Array.isArray(row.examples)) {
      for (const ex of row.examples as VocabExampleJson[]) {
        if (ex?.audioUrl) vocabAudioCount += 1
      }
    }
  }

  return {
    levels,
    subLevels,
    kanjis,
    vocabs,
    radicals,
    dokkaiPassages,
    dokkaiQuestions,
    vocabExamQuestions,
    customQuestionBanks,
    customQuestions,
    users,
    userProgress,
    quizResults,
    quizAttempts,
    quizAnswers,
    weakKanji,
    teacherApplications,
    audioReferences: vocabAudioCount + dokkaiAudioCount + vocabExamAudioCount + customQAudioCount,
  }
}

/**
 * Export database tables as a structured, deterministic JSON snapshot suitable for re-injection/migration.
 * Sensitive credentials (User.password, Account, Session, VerificationToken) are strictly excluded.
 */
export async function exportDatabaseSnapshot(scope: BackupScope) {
  const includeKanji = scope === 'all' || scope === 'kanji'
  const includeExams = scope === 'all' || scope === 'exams'
  const includeUsers = scope === 'all' || scope === 'users'

  const [
    levels,
    subLevels,
    kanjis,
    vocabs,
    radicals,
    dokkaiPassages,
    dokkaiQuestions,
    vocabExamQuestions,
    customQuestionBanks,
    customQuestions,
    users,
    userProgress,
    quizResults,
    quizAttempts,
    quizAnswers,
    weakKanji,
    teacherApplications,
  ] = await Promise.all([
    includeKanji ? prisma.level.findMany({ orderBy: { id: 'desc' } }) : Promise.resolve(undefined),
    includeKanji ? prisma.subLevel.findMany({ orderBy: [{ levelId: 'desc' }, { number: 'asc' }] }) : Promise.resolve(undefined),
    includeKanji ? prisma.kanji.findMany({ orderBy: [{ levelId: 'desc' }, { subLevelId: 'asc' }, { freq: 'asc' }, { character: 'asc' }] }) : Promise.resolve(undefined),
    includeKanji ? prisma.vocab.findMany({ orderBy: [{ kanjiChar: 'asc' }, { id: 'asc' }] }) : Promise.resolve(undefined),
    includeKanji ? prisma.radical.findMany({ orderBy: [{ strokeCount: 'asc' }, { radical: 'asc' }] }) : Promise.resolve(undefined),
    includeExams ? prisma.dokkaiPassage.findMany({ orderBy: [{ kind: 'asc' }, { id: 'asc' }] }) : Promise.resolve(undefined),
    includeExams ? prisma.dokkaiQuestion.findMany({ orderBy: [{ passageId: 'asc' }, { orderIdx: 'asc' }] }) : Promise.resolve(undefined),
    includeExams ? prisma.vocabExamQuestion.findMany({ orderBy: [{ mode: 'asc' }, { targetWord: 'asc' }] }) : Promise.resolve(undefined),
    includeExams ? prisma.customQuestionBank.findMany({ orderBy: { createdAt: 'asc' } }) : Promise.resolve(undefined),
    includeExams ? prisma.customQuestion.findMany({ orderBy: [{ bankId: 'asc' }, { id: 'asc' }] }) : Promise.resolve(undefined),
    includeUsers
      ? prisma.user.findMany({
          orderBy: { createdAt: 'asc' },
          select: {
            id: true,
            name: true,
            email: true,
            emailVerified: true,
            image: true,
            role: true,
            createdAt: true,
            updatedAt: true,
          },
        })
      : Promise.resolve(undefined),
    includeUsers ? prisma.userProgress.findMany({ orderBy: [{ userId: 'asc' }, { completedAt: 'asc' }] }) : Promise.resolve(undefined),
    includeUsers ? prisma.quizResult.findMany({ orderBy: { createdAt: 'asc' } }) : Promise.resolve(undefined),
    includeUsers ? prisma.quizAttempt.findMany({ orderBy: { createdAt: 'asc' } }) : Promise.resolve(undefined),
    includeUsers ? prisma.quizAnswer.findMany({ orderBy: [{ attemptId: 'asc' }, { orderIdx: 'asc' }] }) : Promise.resolve(undefined),
    includeUsers ? prisma.weakKanji.findMany({ orderBy: [{ userId: 'asc' }, { mistakeCount: 'desc' }] }) : Promise.resolve(undefined),
    includeUsers ? prisma.teacherApplication.findMany({ orderBy: { createdAt: 'asc' } }) : Promise.resolve(undefined),
  ])

  const tables: Record<string, unknown[]> = {}
  if (levels) tables.Level = levels
  if (subLevels) tables.SubLevel = subLevels
  if (kanjis) tables.Kanji = kanjis
  if (vocabs) tables.Vocab = vocabs
  if (radicals) tables.Radical = radicals
  if (dokkaiPassages) tables.DokkaiPassage = dokkaiPassages
  if (dokkaiQuestions) tables.DokkaiQuestion = dokkaiQuestions
  if (vocabExamQuestions) tables.VocabExamQuestion = vocabExamQuestions
  if (customQuestionBanks) tables.CustomQuestionBank = customQuestionBanks
  if (customQuestions) tables.CustomQuestion = customQuestions
  if (users) tables.User = users
  if (userProgress) tables.UserProgress = userProgress
  if (quizResults) tables.QuizResult = quizResults
  if (quizAttempts) tables.QuizAttempt = quizAttempts
  if (quizAnswers) tables.QuizAnswer = quizAnswers
  if (weakKanji) tables.WeakKanji = weakKanji
  if (teacherApplications) tables.TeacherApplication = teacherApplications

  const counts = Object.fromEntries(
    Object.entries(tables).map(([name, rows]) => [name, rows.length])
  )

  return {
    meta: {
      app: 'KanjiPaham',
      formatVersion: 1,
      scope,
      exportedAt: new Date().toISOString(),
      excludedSensitiveModels: ['User.password', 'Account', 'Session', 'VerificationToken'],
      counts,
    },
    tables,
  }
}

function extractRelativeAudioPath(url: string, bucket: string): { path: string; folder: string } {
  const marker = `/storage/v1/object/public/${bucket}/`
  const idx = url.indexOf(marker)
  const rawPath = idx >= 0 ? url.slice(idx + marker.length) : url.replace(/^https?:\/\/[^/]+\//, '')
  const cleanPath = decodeURIComponent(rawPath.split('?')[0] || 'audio.mp3').replace(/^\/+/, '')
  const parts = cleanPath.split('/')
  const folder = parts.length > 1 ? parts[0] : 'misc'
  return { path: cleanPath, folder }
}

interface StorageListItem {
  name: string
  id: string | null
  metadata?: { size?: number } | null
}

async function listSupabaseAudioObjects(): Promise<Array<{ path: string; folder: string; url: string; sizeBytes?: number }>> {
  const { url, serviceKey, bucket } = getSupabaseStorageConfig()
  if (!url || !serviceKey) return []

  const headers: Record<string, string> = {
    apikey: serviceKey,
    'Content-Type': 'application/json',
  }
  if (!serviceKey.startsWith('sb_secret_')) {
    headers.Authorization = `Bearer ${serviceKey}`
  }

  const endpoint = `${url}/storage/v1/object/list/${encodeURIComponent(bucket)}`
  const results: Array<{ path: string; folder: string; url: string; sizeBytes?: number }> = []

  async function walk(prefix: string) {
    let offset = 0
    const limit = 1000
    while (true) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify({ prefix, limit, offset, sortBy: { column: 'name', order: 'asc' } }),
      })
      if (!res.ok) break
      const items = (await res.json()) as StorageListItem[]
      if (!Array.isArray(items) || items.length === 0) break

      for (const item of items) {
        if (!item?.name) continue
        const fullPath = prefix ? `${prefix}/${item.name}` : item.name
        if (item.id === null) {
          await walk(fullPath)
        } else {
          const folder = fullPath.includes('/') ? fullPath.split('/')[0] : 'misc'
          results.push({
            path: fullPath,
            folder,
            url: `${url}/storage/v1/object/public/${encodeURIComponent(bucket)}/${fullPath}`,
            sizeBytes: item.metadata?.size,
          })
        }
      }
      if (items.length < limit) break
      offset += limit
    }
  }

  await walk('')
  return results
}

/**
 * Collect all voice/audio entries from DB references and Supabase Storage bucket objects, deduplicated by URL.
 */
export async function collectAudioManifest(): Promise<{
  exportedAt: string
  bucket: string
  totalFiles: number
  files: AudioManifestEntry[]
}> {
  const { bucket } = getSupabaseStorageConfig()
  const [vocabs, dokkais, vocabExams, customQuestions, storageObjects] = await Promise.all([
    prisma.vocab.findMany({
      select: { id: true, kanjiChar: true, word: true, audioUrl: true, examples: true },
    }),
    prisma.dokkaiPassage.findMany({
      where: { audioUrl: { not: null } },
      select: { id: true, title: true, audioUrl: true },
    }),
    prisma.vocabExamQuestion.findMany({
      where: { audioUrl: { not: null } },
      select: { id: true, targetWord: true, mode: true, audioUrl: true },
    }),
    prisma.customQuestion.findMany({
      where: { audioUrl: { not: null } },
      select: { id: true, prompt: true, audioUrl: true },
    }),
    listSupabaseAudioObjects().catch(() => []),
  ])

  const byUrl = new Map<string, AudioManifestEntry>()

  const addEntry = (entry: Omit<AudioManifestEntry, 'path' | 'folder'>) => {
    const cleanUrl = entry.url.trim()
    if (!cleanUrl) return
    const { path, folder } = extractRelativeAudioPath(cleanUrl, bucket)
    if (!byUrl.has(cleanUrl)) {
      byUrl.set(cleanUrl, { ...entry, url: cleanUrl, path, folder })
    }
  }

  for (const v of vocabs) {
    if (v.audioUrl) {
      addEntry({
        url: v.audioUrl,
        source: 'vocab',
        refId: v.id,
        label: `${v.kanjiChar} - ${v.word}`,
      })
    }
    if (Array.isArray(v.examples)) {
      (v.examples as VocabExampleJson[]).forEach((ex, idx) => {
        if (ex?.audioUrl) {
          addEntry({
            url: ex.audioUrl,
            source: 'vocab_example',
            refId: `${v.id}#ex${idx + 1}`,
            label: `${v.word}: ${ex.ja ?? `Contoh ${idx + 1}`}`,
          })
        }
      })
    }
  }

  for (const d of dokkais) {
    if (d.audioUrl) {
      addEntry({ url: d.audioUrl, source: 'dokkai', refId: d.id, label: d.title })
    }
  }

  for (const q of vocabExams) {
    if (q.audioUrl) {
      addEntry({
        url: q.audioUrl,
        source: 'vocab_exam',
        refId: q.id,
        label: `${q.mode}: ${q.targetWord}`,
      })
    }
  }

  for (const cq of customQuestions) {
    if (cq.audioUrl) {
      addEntry({
        url: cq.audioUrl,
        source: 'custom_question',
        refId: cq.id,
        label: cq.prompt.slice(0, 60),
      })
    }
  }

  for (const obj of storageObjects) {
    const existing = byUrl.get(obj.url)
    if (existing) {
      if (obj.sizeBytes && !existing.sizeBytes) existing.sizeBytes = obj.sizeBytes
    } else {
      byUrl.set(obj.url, {
        url: obj.url,
        path: obj.path,
        folder: obj.folder,
        source: 'storage',
        refId: obj.path,
        label: obj.path,
        sizeBytes: obj.sizeBytes,
      })
    }
  }

  const files = Array.from(byUrl.values()).sort((a, b) => a.path.localeCompare(b.path))
  return {
    exportedAt: new Date().toISOString(),
    bucket,
    totalFiles: files.length,
    files,
  }
}
