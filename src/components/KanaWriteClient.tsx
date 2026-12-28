'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Shuffle,
  Volume2,
} from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { KanaWritingCanvas } from '@/components/KanaWritingCanvas'
import { useJapaneseSpeech } from '@/hooks/useJapaneseSpeech'
import type { KanaEntry, KanaType } from '@/lib/types'

interface Props {
  data: KanaEntry[]
  initialChar?: string
}

type FilterGroup = 'all' | 'gojuon' | 'dakuten'

const COPY = {
  id: {
    back: 'Kembali ke Kana',
    examLink: 'Ujian Kana',
    title: 'Latihan Menulis Kana',
    subtitle: 'Tulis huruf dari ingatan berdasarkan romaji, lalu cek hasilnya di kanvas.',
    all: 'Semua',
    gojuon: 'Dasar',
    dakuten: 'Tenten & Maru',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
    random: 'Acak',
    play: 'Suara',
    pickChar: 'Pilih huruf lain',
    writePrompt: (script: string) => `Tulis huruf ${script}`,
  },
  en: {
    back: 'Back to Kana',
    examLink: 'Kana Exam',
    title: 'Kana Writing Practice',
    subtitle: 'Write the character from memory using the romaji, then reveal the result to check.',
    all: 'All',
    gojuon: 'Basic',
    dakuten: 'Tenten & Maru',
    prev: 'Prev',
    next: 'Next',
    random: 'Random',
    play: 'Sound',
    pickChar: 'Choose another character',
    writePrompt: (script: string) => `Write in ${script}`,
  },
} as const

export function KanaWriteClient({ data, initialChar }: Props) {
  const { lang } = useLanguage()
  const t = COPY[lang]
  const { speak, isPlaying, isSupported } = useJapaneseSpeech()

  const initialEntry = useMemo(
    () => (initialChar ? data.find((e) => e.character === initialChar) : undefined) ?? data[0],
    [data, initialChar]
  )

  const [activeTab, setActiveTab] = useState<KanaType>(initialEntry?.type ?? 'hiragana')
  const [groupFilter, setGroupFilter] = useState<FilterGroup>('all')
  const [selectedChar, setSelectedChar] = useState<string>(initialEntry?.character ?? '')
  const [showResult, setShowResult] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [showNumbers, setShowNumbers] = useState(false)

  const visibleItems = useMemo(() => {
    return data.filter((item) => {
      if (item.type !== activeTab) return false
      if (groupFilter !== 'all' && item.group !== groupFilter) return false
      return true
    })
  }, [data, activeTab, groupFilter])

  const currentIdx = Math.max(
    0,
    visibleItems.findIndex((item) => item.character === selectedChar)
  )
  const currentEntry = visibleItems[currentIdx] ?? visibleItems[0]

  const switchTab = (next: KanaType) => {
    setActiveTab(next)
    const first = data.find(
      (item) => item.type === next && (groupFilter === 'all' || item.group === groupFilter)
    )
    if (first) setSelectedChar(first.character)
  }

  const switchGroup = (next: FilterGroup) => {
    setGroupFilter(next)
    const first = data.find(
      (item) => item.type === activeTab && (next === 'all' || item.group === next)
    )
    if (first) setSelectedChar(first.character)
  }

  const goStep = (delta: number) => {
    if (visibleItems.length === 0) return
    const nextIdx = (currentIdx + delta + visibleItems.length) % visibleItems.length
    setSelectedChar(visibleItems[nextIdx].character)
  }

  const goRandom = () => {
    if (visibleItems.length <= 1) return
    let nextIdx = currentIdx
    while (nextIdx === currentIdx) {
      nextIdx = Math.floor(Math.random() * visibleItems.length)
    }
    setSelectedChar(visibleItems[nextIdx].character)
  }

  if (!currentEntry || !currentEntry.svgFile) return null

  const note = lang === 'id' ? currentEntry.note_id : currentEntry.note_en

  return (
    <div className="px-4 py-6 pb-24 md:pb-10 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/kana"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-muted hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.back}
        </Link>
        <Link
          href="/kana/quiz"
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border border-border-color bg-surface text-text-main hover:border-primary/50 hover:text-primary transition-colors"
        >
          <ClipboardCheck className="w-3.5 h-3.5" />
          {t.examLink}
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-text-main">{t.title}</h1>
        <p className="text-sm text-text-muted mt-0.5">{t.subtitle}</p>
      </div>

      {/* Script Tabs */}
      <div className="flex p-1 bg-surface border border-border-color rounded-xl" role="tablist">
        {(['hiragana', 'katakana'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => switchTab(tab)}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === tab
                ? 'bg-background shadow-sm text-primary'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            {tab === 'hiragana' ? 'Hiragana' : 'Katakana'}
          </button>
        ))}
      </div>

      {/* Active Character Header Card + Canvas */}
      <div className="bg-surface border border-border-color rounded-3xl p-4 sm:p-6 space-y-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {showResult ? (
              <>
                <span className="text-4xl font-jp font-medium text-text-main leading-none">
                  {currentEntry.character}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-primary">{currentEntry.romaji}</span>
                    {currentEntry.baseChar && (
                      <span className="text-[11px] font-medium text-text-muted px-2 py-0.5 rounded-full bg-card-muted/70">
                        {currentEntry.baseChar}→{currentEntry.character}
                      </span>
                    )}
                  </div>
                  {note && <p className="text-xs text-text-muted truncate max-w-[200px] sm:max-w-xs">{note}</p>}
                </div>
              </>
            ) : (
              <div className="min-w-0">
                <span className="text-3xl sm:text-4xl font-bold text-primary leading-none block">
                  {currentEntry.romaji}
                </span>
                <p className="text-xs text-text-muted mt-1">
                  {t.writePrompt(activeTab === 'hiragana' ? 'Hiragana' : 'Katakana')}
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={!isSupported}
            onClick={() => speak(currentEntry.character)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary/10 text-primary text-xs font-semibold hover:bg-primary hover:text-white disabled:opacity-50 transition-colors cursor-pointer shrink-0"
          >
            <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-pulse' : ''}`} />
            {t.play}
          </button>
        </div>

        <KanaWritingCanvas
          key={currentEntry.character}
          character={currentEntry.character}
          svgFile={currentEntry.svgFile}
          showResult={showResult}
          showGuide={showGuide}
          showNumbers={showNumbers}
          onToggleResult={() => setShowResult((v) => !v)}
          onToggleGuide={() => setShowGuide((v) => !v)}
          onToggleNumbers={() => setShowNumbers((v) => !v)}
        />

        {/* Navigation Prev / Random / Next */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border-color">
          <button
            type="button"
            onClick={() => goStep(-1)}
            className="py-2 px-2 rounded-xl border border-border-color bg-background text-xs font-semibold text-text-main hover:border-primary/40 inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            {t.prev}
          </button>
          <button
            type="button"
            onClick={goRandom}
            className="py-2 px-2 rounded-xl border border-border-color bg-background text-xs font-semibold text-text-main hover:border-primary/40 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            {t.random}
          </button>
          <button
            type="button"
            onClick={() => goStep(1)}
            className="py-2 px-2 rounded-xl border border-border-color bg-background text-xs font-semibold text-text-main hover:border-primary/40 inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
          >
            {t.next}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Character Picker */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-sm font-bold text-text-main">
            {t.pickChar}{' '}
            <span className="text-xs font-normal text-text-subtle">
              ({currentIdx + 1}/{visibleItems.length})
            </span>
          </h2>
          <div className="flex gap-1.5">
            {(
              [
                { id: 'all', label: t.all },
                { id: 'gojuon', label: t.gojuon },
                { id: 'dakuten', label: t.dakuten },
              ] as const
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => switchGroup(g.id)}
                aria-pressed={groupFilter === g.id}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                  groupFilter === g.id
                    ? 'bg-primary text-white border-primary'
                    : 'bg-surface text-text-muted border-border-color hover:text-text-main'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-9 md:grid-cols-10 gap-1.5 sm:gap-2">
          {visibleItems.map((item) => {
            const isSelected = item.character === currentEntry.character
            return (
              <button
                key={item.character}
                type="button"
                onClick={() => setSelectedChar(item.character)}
                aria-label={showResult ? `${item.character} (${item.romaji})` : item.romaji}
                aria-pressed={isSelected}
                className={`aspect-square flex flex-col items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-surface text-text-main border-border-color hover:border-primary/50'
                }`}
              >
                {showResult ? (
                  <>
                    <span className="text-lg sm:text-xl font-jp font-medium leading-none">
                      {item.character}
                    </span>
                    <span
                      className={`text-[10px] leading-none mt-1 ${
                        isSelected ? 'text-white/85' : 'text-text-subtle'
                      }`}
                    >
                      {item.romaji}
                    </span>
                  </>
                ) : (
                  <span className="text-sm sm:text-base font-semibold leading-none">
                    {item.romaji}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
