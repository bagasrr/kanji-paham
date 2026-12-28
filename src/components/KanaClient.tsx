'use client'

import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { ClipboardCheck, PenTool, Volume2, X } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { useJapaneseSpeech } from '@/hooks/useJapaneseSpeech'
import type { KanaEntry, KanaGroup, KanaModifier, KanaType } from '@/lib/types'

interface Props {
  data: KanaEntry[]
}

type GroupFilter = 'all' | KanaGroup

const VOWEL_COLS = ['a', 'i', 'u', 'e', 'o'] as const
const YOON_COLS = ['ya', 'yu', 'yo'] as const
const GOJUON_ROW_ORDER = ['a', 'k', 's', 't', 'n', 'h', 'm', 'y', 'r', 'w', 'nn'] as const
const DAKUTEN_ROWS = ['g', 'z', 'd', 'b'] as const
const HANDAKUTEN_ROWS = ['p'] as const
const YOON_BASE_ROWS = ['ky', 'sh', 'ch', 'ny', 'hy', 'my', 'ry'] as const
const YOON_VOICED_ROWS = ['gy', 'j', 'by', 'py'] as const
const EXT_VOWEL_ROWS = ['v_ext', 'f_ext', 'ts_ext', 'w_ext', 'kw_ext'] as const
const EXT_OTHER_ROWS = ['td_ext', 'sjc_ext'] as const

const COPY = {
  id: {
    subtitle: 'Ketuk huruf untuk mendengar suara & melihat perubahan tenten (゛) / maru (゜).',
    all: 'Semua',
    gojuon: 'Dasar',
    dakuten: 'Tenten & Maru',
    yoon: 'Gabungan',
    extended: 'Serapan',
    basicTitle: 'Huruf Dasar (Gojūon)',
    basicHint: 'Coba ubah mode di bawah untuk melihat huruf dasar berubah dengan tenten (゛) atau maru (゜):',
    modeBase: 'Dasar',
    modeDakuten: '+ ゛ Tenten',
    modeHandakuten: '+ ゜ Maru',
    ruleDakuten: 'Hanya baris か・さ・た・は yang berubah saat ditambah tenten (゛).',
    ruleDakutenKata: 'Hanya baris カ・サ・タ・ハ yang berubah saat ditambah tenten (゛).',
    ruleHandakuten: 'Hanya baris は yang berubah saat ditambah maru (゜).',
    ruleHandakutenKata: 'Hanya baris ハ yang berubah saat ditambah maru (゜).',
    dakutenTitle: 'Tenten (゛) — Bunyi Bergetar',
    handakutenTitle: 'Maru (゜) — Bunyi P',
    yoonTitle: 'Huruf Gabungan (Yōon)',
    yoonBaseLabel: 'Dari huruf dasar',
    yoonVoicedLabel: 'Dari tenten & maru',
    extTitle: 'Katakana Bunyi Serapan Asing',
    extOtherLabel: 'Kombinasi lainnya',
    playAudio: 'Putar suara',
    playing: 'Memutar...',
    transformLabel: 'Perubahan bentuk',
    relatedYoonLabel: 'Gabungan terkait (Yōon)',
    close: 'Tutup',
    baseTag: 'Dasar',
    dakutenTag: '+ ゛ Tenten',
    handakutenTag: '+ ゜ Maru',
    speechFallback: 'Suara browser tidak tersedia di perangkat ini.',
    examBtn: 'Ujian Kana',
    writeBtn: 'Latihan Menulis',
    practiceThisChar: 'Latih Menulis',
    groupBadgeBase: 'Dasar',
    groupBadgeDakuten: 'Tenten (゛)',
    groupBadgeHandakuten: 'Maru (゜)',
    groupBadgeYoon: 'Gabungan (Yōon)',
    groupBadgeExtended: 'Serapan',
  },
  en: {
    subtitle: 'Tap any character to hear its sound & explore tenten (゛) / maru (゜) forms.',
    all: 'All',
    gojuon: 'Basic',
    dakuten: 'Tenten & Maru',
    yoon: 'Combinations',
    extended: 'Loanwords',
    basicTitle: 'Basic Kana (Gojūon)',
    basicHint: 'Switch modes below to watch basic kana transform with tenten (゛) or maru (゜):',
    modeBase: 'Basic',
    modeDakuten: '+ ゛ Tenten',
    modeHandakuten: '+ ゜ Maru',
    ruleDakuten: 'Only the か・さ・た・は rows change when tenten (゛) is added.',
    ruleDakutenKata: 'Only the カ・サ・タ・ハ rows change when tenten (゛) is added.',
    ruleHandakuten: 'Only the は row changes when maru (゜) is added.',
    ruleHandakutenKata: 'Only the ハ row changes when maru (゜) is added.',
    dakutenTitle: 'Tenten (゛) — Voiced Sounds',
    handakutenTitle: 'Maru (゜) — P Sounds',
    yoonTitle: 'Combined Sounds (Yōon)',
    yoonBaseLabel: 'From basic kana',
    yoonVoicedLabel: 'From tenten & maru',
    extTitle: 'Extended Katakana (Loanwords)',
    extOtherLabel: 'Other combinations',
    playAudio: 'Play sound',
    playing: 'Playing...',
    transformLabel: 'Form transformation',
    relatedYoonLabel: 'Related combinations (Yōon)',
    close: 'Close',
    baseTag: 'Basic',
    dakutenTag: '+ ゛ Tenten',
    handakutenTag: '+ ゜ Maru',
    speechFallback: 'Browser speech playback is unavailable on this device.',
    examBtn: 'Kana Exam',
    writeBtn: 'Writing Practice',
    practiceThisChar: 'Practice Writing',
    groupBadgeBase: 'Basic',
    groupBadgeDakuten: 'Tenten (゛)',
    groupBadgeHandakuten: 'Maru (゜)',
    groupBadgeYoon: 'Combination (Yōon)',
    groupBadgeExtended: 'Loanword',
  },
} as const

function buildGridRows(entries: KanaEntry[], rowOrder: readonly string[], colCount: number) {
  const rowMap = new Map<string, (KanaEntry | null)[]>()
  for (const r of rowOrder) {
    rowMap.set(r, Array.from({ length: colCount }, () => null))
  }
  for (const entry of entries) {
    const slots = rowMap.get(entry.row)
    if (slots && entry.col >= 0 && entry.col < colCount) {
      slots[entry.col] = entry
    }
  }
  return rowOrder.map((row) => ({ row, cells: rowMap.get(row) ?? [] }))
}

function getGroupBadge(entry: KanaEntry, t: (typeof COPY)['id'] | (typeof COPY)['en']) {
  if (entry.group === 'extended') return t.groupBadgeExtended
  if (entry.group === 'yoon') return t.groupBadgeYoon
  if (entry.modifier === 'dakuten') return t.groupBadgeDakuten
  if (entry.modifier === 'handakuten') return t.groupBadgeHandakuten
  return t.groupBadgeBase
}

export function KanaClient({ data }: Props) {
  const { lang } = useLanguage()
  const t = COPY[lang]
  const { speak, stop, isPlaying, isSupported } = useJapaneseSpeech()

  const [activeTab, setActiveTab] = useState<KanaType>('hiragana')
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all')
  const [transformMode, setTransformMode] = useState<KanaModifier>('base')
  const [selectedEntry, setSelectedEntry] = useState<KanaEntry | null>(null)

  const scriptItems = useMemo(
    () => data.filter((item) => item.type === activeTab),
    [data, activeTab]
  )

  const gojuonItems = useMemo(
    () => scriptItems.filter((item) => item.group === 'gojuon'),
    [scriptItems]
  )
  const dakutenItems = useMemo(
    () => scriptItems.filter((item) => item.group === 'dakuten'),
    [scriptItems]
  )
  const yoonItems = useMemo(
    () => scriptItems.filter((item) => item.group === 'yoon'),
    [scriptItems]
  )
  const extendedItems = useMemo(
    () => scriptItems.filter((item) => item.group === 'extended'),
    [scriptItems]
  )

  // Look up transforms by base character within the current script
  const { byChar, dakutenByBase, handakutenByBase, yoonByBase } = useMemo(() => {
    const charMap = new Map<string, KanaEntry>()
    const dMap = new Map<string, KanaEntry>()
    const hMap = new Map<string, KanaEntry>()
    const yMap = new Map<string, KanaEntry[]>()

    for (const item of scriptItems) {
      charMap.set(item.character, item)
      if (item.group === 'dakuten' && item.baseChar) {
        if (item.modifier === 'dakuten') dMap.set(item.baseChar, item)
        if (item.modifier === 'handakuten') hMap.set(item.baseChar, item)
      }
      if (item.group === 'yoon' && item.baseChar) {
        const list = yMap.get(item.baseChar) ?? []
        list.push(item)
        yMap.set(item.baseChar, list)
      }
    }

    return { byChar: charMap, dakutenByBase: dMap, handakutenByBase: hMap, yoonByBase: yMap }
  }, [scriptItems])

  const counts = useMemo(
    () => ({
      hiragana: data.filter((k) => k.type === 'hiragana').length,
      katakana: data.filter((k) => k.type === 'katakana').length,
      gojuon: gojuonItems.length,
      dakuten: dakutenItems.length,
      yoon: yoonItems.length,
      extended: extendedItems.length,
    }),
    [data, gojuonItems.length, dakutenItems.length, yoonItems.length, extendedItems.length]
  )

  useEffect(() => {
    if (!selectedEntry) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedEntry(null)
        stop()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedEntry, stop])

  const switchScript = (next: KanaType) => {
    setActiveTab(next)
    setTransformMode('base')
    setSelectedEntry(null)
    stop()
    if (next === 'hiragana' && groupFilter === 'extended') {
      setGroupFilter('all')
    }
  }

  const handleSelectEntry = (entry: KanaEntry) => {
    setSelectedEntry(entry)
    speak(entry.character)
  }

  const closeModal = () => {
    setSelectedEntry(null)
    stop()
  }

  // Build inspector family chips for the selected character (Base ↔ Tenten ↔ Maru)
  const familyOptions = useMemo(() => {
    if (!selectedEntry || (selectedEntry.group !== 'gojuon' && selectedEntry.group !== 'dakuten')) {
      return []
    }
    const baseChar =
      selectedEntry.group === 'gojuon' ? selectedEntry.character : selectedEntry.baseChar
    if (!baseChar) return []
    const baseEntry = byChar.get(baseChar)
    const dEntry = dakutenByBase.get(baseChar)
    const hEntry = handakutenByBase.get(baseChar)
    if (!baseEntry || (!dEntry && !hEntry)) return []

    const list: Array<{ label: string; entry: KanaEntry }> = [
      { label: t.baseTag, entry: baseEntry },
    ]
    if (dEntry) list.push({ label: t.dakutenTag, entry: dEntry })
    if (hEntry) list.push({ label: t.handakutenTag, entry: hEntry })
    return list
  }, [selectedEntry, byChar, dakutenByBase, handakutenByBase, t.baseTag, t.dakutenTag, t.handakutenTag])

  const relatedYoon = useMemo(() => {
    if (!selectedEntry) return []
    return yoonByBase.get(selectedEntry.character) ?? []
  }, [selectedEntry, yoonByBase])

  const filterOptions: Array<{ id: GroupFilter; label: string; count: number }> = [
    { id: 'all', label: t.all, count: scriptItems.length },
    { id: 'gojuon', label: t.gojuon, count: counts.gojuon },
    { id: 'dakuten', label: t.dakuten, count: counts.dakuten },
    { id: 'yoon', label: t.yoon, count: counts.yoon },
  ]
  if (activeTab === 'katakana') {
    filterOptions.push({ id: 'extended', label: t.extended, count: counts.extended })
  }

  const gojuonGrid = buildGridRows(gojuonItems, GOJUON_ROW_ORDER, 5)
  const dakutenGrid = buildGridRows(dakutenItems, DAKUTEN_ROWS, 5)
  const handakutenGrid = buildGridRows(dakutenItems, HANDAKUTEN_ROWS, 5)
  const yoonBaseGrid = buildGridRows(yoonItems, YOON_BASE_ROWS, 3)
  const yoonVoicedGrid = buildGridRows(yoonItems, YOON_VOICED_ROWS, 3)
  const extVowelGrid = buildGridRows(extendedItems, EXT_VOWEL_ROWS, 5)
  const extOtherItems = extendedItems.filter((item) =>
    (EXT_OTHER_ROWS as readonly string[]).includes(item.row)
  )

  const selectedNote = selectedEntry
    ? lang === 'id'
      ? selectedEntry.note_id
      : selectedEntry.note_en
    : undefined

  const selectedFormula = useMemo(() => {
    if (!selectedEntry) return undefined
    if (selectedEntry.formula) return selectedEntry.formula
    if (selectedEntry.group === 'dakuten' && selectedEntry.baseChar) {
      const mark = selectedEntry.modifier === 'handakuten' ? '゜' : '゛'
      return `${selectedEntry.baseChar} + ${mark} → ${selectedEntry.character}`
    }
    return undefined
  }, [selectedEntry])

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      {/* Header */}
      <div className="space-y-3">
        <div>
          <h1 className="text-2xl font-bold text-text-main mb-1.5">Kana</h1>
          <p className="text-sm text-text-muted">{t.subtitle}</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href="/kana/quiz"
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-primary text-white text-xs sm:text-sm font-semibold hover:bg-primary-hover transition-colors shadow-sm"
          >
            <ClipboardCheck className="w-4 h-4 shrink-0" />
            <span>{t.examBtn}</span>
          </Link>
          <Link
            href="/kana/write"
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-surface border border-border-color text-text-main text-xs sm:text-sm font-semibold hover:border-primary/50 hover:text-primary transition-colors"
          >
            <PenTool className="w-4 h-4 shrink-0" />
            <span>{t.writeBtn}</span>
          </Link>
        </div>
      </div>

      {/* Script Tabs */}
      <div className="flex p-1 bg-surface border border-border-color rounded-xl" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'hiragana'}
          onClick={() => switchScript('hiragana')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === 'hiragana'
              ? 'bg-background shadow-sm text-primary'
              : 'text-text-muted hover:text-text-main'
          }`}
        >
          Hiragana <span className="text-xs font-normal opacity-75">({counts.hiragana})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'katakana'}
          onClick={() => switchScript('katakana')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
            activeTab === 'katakana'
              ? 'bg-background shadow-sm text-primary'
              : 'text-text-muted hover:text-text-main'
          }`}
        >
          Katakana <span className="text-xs font-normal opacity-75">({counts.katakana})</span>
        </button>
      </div>

      {/* Group Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setGroupFilter(option.id)}
            aria-pressed={groupFilter === option.id}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              groupFilter === option.id
                ? 'bg-primary text-white border-primary'
                : 'bg-surface text-text-muted border-border-color hover:border-primary/40 hover:text-text-main'
            }`}
          >
            {option.label} <span className="opacity-80">{option.count}</span>
          </button>
        ))}
      </div>

      {/* Section 1: Basic Gojūon with interactive Tenten / Maru live transform */}
      {(groupFilter === 'all' || groupFilter === 'gojuon') && (
        <section className="space-y-3">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-text-main">{t.basicTitle}</h2>
              <p className="text-xs text-text-muted mt-0.5">{t.basicHint}</p>
            </div>
            <div className="inline-flex p-1 bg-card-muted/70 border border-border-color rounded-xl self-start">
              {(
                [
                  { id: 'base', label: t.modeBase },
                  { id: 'dakuten', label: t.modeDakuten },
                  { id: 'handakuten', label: t.modeHandakuten },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTransformMode(mode.id)}
                  aria-pressed={transformMode === mode.id}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    transformMode === mode.id
                      ? 'bg-surface text-primary shadow-sm'
                      : 'text-text-muted hover:text-text-main'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {transformMode !== 'base' && (
            <div className="text-xs px-3 py-2 rounded-lg bg-primary/8 border border-primary/20 text-text-main">
              {transformMode === 'dakuten'
                ? activeTab === 'hiragana'
                  ? t.ruleDakuten
                  : t.ruleDakutenKata
                : activeTab === 'hiragana'
                  ? t.ruleHandakuten
                  : t.ruleHandakutenKata}
            </div>
          )}

          {/* Vowel Column Headers */}
          <div className="grid grid-cols-5 gap-2 md:gap-3 text-center text-[11px] font-semibold uppercase tracking-wider text-text-subtle">
            {VOWEL_COLS.map((v) => (
              <div key={v}>{v}</div>
            ))}
          </div>

          <div className="space-y-2 md:space-y-3">
            {gojuonGrid.map(({ row, cells }) => (
              <div key={row} className="grid grid-cols-5 gap-2 md:gap-3">
                {cells.map((baseItem, idx) => {
                  if (!baseItem) {
                    return <div key={`${row}-empty-${idx}`} className="aspect-square" aria-hidden="true" />
                  }

                  const dEntry = dakutenByBase.get(baseItem.character)
                  const hEntry = handakutenByBase.get(baseItem.character)
                  const transformed =
                    transformMode === 'dakuten'
                      ? dEntry
                      : transformMode === 'handakuten'
                        ? hEntry
                        : undefined

                  const displayItem = transformed ?? baseItem
                  const isDimmed = transformMode !== 'base' && !transformed
                  const hasBadge = transformMode === 'base' && (dEntry || hEntry)

                  return (
                    <button
                      key={baseItem.character}
                      type="button"
                      onClick={() => handleSelectEntry(displayItem)}
                      aria-label={`${displayItem.character} (${displayItem.romaji})`}
                      className={`relative aspect-square flex flex-col items-center justify-center rounded-xl border transition-all cursor-pointer group ${
                        transformed
                          ? 'bg-primary/8 border-primary/50 hover:border-primary shadow-sm'
                          : isDimmed
                            ? 'bg-surface/40 border-border-color/50 opacity-35 hover:opacity-75'
                            : 'bg-surface border-border-color hover:border-primary/50'
                      }`}
                    >
                      {transformed && (
                        <span className="absolute top-1 left-1 right-1 text-center text-[9px] sm:text-[10px] font-medium text-primary leading-none truncate">
                          {baseItem.character}→{transformed.character}
                        </span>
                      )}
                      {hasBadge && (
                        <span
                          className="absolute top-1 right-1.5 text-[10px] font-bold text-text-subtle group-hover:text-primary leading-none"
                          aria-hidden="true"
                        >
                          {dEntry && hEntry ? '゛゜' : '゛'}
                        </span>
                      )}
                      <span
                        className={`text-2xl sm:text-3xl md:text-4xl font-medium font-jp leading-none transition-colors ${
                          transformed
                            ? 'text-primary mt-2'
                            : 'text-text-main group-hover:text-primary'
                        }`}
                      >
                        {displayItem.character}
                      </span>
                      <span className="text-[11px] sm:text-xs text-text-muted mt-1 leading-none">
                        {displayItem.romaji}
                      </span>
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 2: Dakuten & Handakuten Reference */}
      {(groupFilter === 'all' || groupFilter === 'dakuten') && (
        <section className="space-y-4">
          <div className="space-y-2.5">
            <h2 className="text-base font-bold text-text-main">{t.dakutenTitle}</h2>
            <div className="grid grid-cols-5 gap-2 md:gap-3 text-center text-[11px] font-semibold uppercase tracking-wider text-text-subtle">
              {VOWEL_COLS.map((v) => (
                <div key={v}>{v}</div>
              ))}
            </div>
            <div className="space-y-2 md:space-y-3">
              {dakutenGrid.map(({ row, cells }) => (
                <div key={row} className="grid grid-cols-5 gap-2 md:gap-3">
                  {cells.map((item, idx) =>
                    item ? (
                      <button
                        key={item.character}
                        type="button"
                        onClick={() => handleSelectEntry(item)}
                        aria-label={`${item.character} (${item.romaji})`}
                        className="relative aspect-square flex flex-col items-center justify-center bg-surface border border-border-color rounded-xl hover:border-primary/50 transition-colors cursor-pointer group"
                      >
                        {item.baseChar && (
                          <span className="absolute top-1 left-1 right-1 text-center text-[9px] sm:text-[10px] text-text-subtle leading-none">
                            {item.baseChar}→{item.character}
                          </span>
                        )}
                        <span className="text-2xl sm:text-3xl md:text-4xl text-text-main font-medium font-jp group-hover:text-primary transition-colors leading-none mt-2">
                          {item.character}
                        </span>
                        <span className="text-[11px] sm:text-xs text-text-muted mt-1 leading-none">
                          {item.romaji}
                          {item.character === 'ぢ' || item.character === 'ヂ' ? ' (di)' : ''}
                          {item.character === 'づ' || item.character === 'ヅ' ? ' (du)' : ''}
                        </span>
                      </button>
                    ) : (
                      <div key={`${row}-empty-${idx}`} className="aspect-square" aria-hidden="true" />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <h3 className="text-base font-bold text-text-main">{t.handakutenTitle}</h3>
            <div className="space-y-2 md:space-y-3">
              {handakutenGrid.map(({ row, cells }) => (
                <div key={row} className="grid grid-cols-5 gap-2 md:gap-3">
                  {cells.map((item, idx) =>
                    item ? (
                      <button
                        key={item.character}
                        type="button"
                        onClick={() => handleSelectEntry(item)}
                        aria-label={`${item.character} (${item.romaji})`}
                        className="relative aspect-square flex flex-col items-center justify-center bg-surface border border-border-color rounded-xl hover:border-primary/50 transition-colors cursor-pointer group"
                      >
                        {item.baseChar && (
                          <span className="absolute top-1 left-1 right-1 text-center text-[9px] sm:text-[10px] text-text-subtle leading-none">
                            {item.baseChar}→{item.character}
                          </span>
                        )}
                        <span className="text-2xl sm:text-3xl md:text-4xl text-text-main font-medium font-jp group-hover:text-primary transition-colors leading-none mt-2">
                          {item.character}
                        </span>
                        <span className="text-[11px] sm:text-xs text-text-muted mt-1 leading-none">
                          {item.romaji}
                        </span>
                      </button>
                    ) : (
                      <div key={`${row}-empty-${idx}`} className="aspect-square" aria-hidden="true" />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Yōon Combinations (3 columns) */}
      {(groupFilter === 'all' || groupFilter === 'yoon') && (
        <section className="space-y-4">
          <h2 className="text-base font-bold text-text-main">{t.yoonTitle}</h2>

          {[
            { label: t.yoonBaseLabel, rows: yoonBaseGrid },
            { label: t.yoonVoicedLabel, rows: yoonVoicedGrid },
          ].map((sub) => (
            <div key={sub.label} className="space-y-2">
              <p className="text-xs font-semibold text-text-muted">{sub.label}</p>
              <div className="grid grid-cols-3 gap-2 md:gap-3 text-center text-[11px] font-semibold uppercase tracking-wider text-text-subtle">
                {YOON_COLS.map((c) => (
                  <div key={c}>{c}</div>
                ))}
              </div>
              <div className="space-y-2 md:space-y-3">
                {sub.rows.map(({ row, cells }) => (
                  <div key={row} className="grid grid-cols-3 gap-2 md:gap-3">
                    {cells.map((item, idx) =>
                      item ? (
                        <button
                          key={item.character}
                          type="button"
                          onClick={() => handleSelectEntry(item)}
                          aria-label={`${item.character} (${item.romaji})`}
                          className="py-3 px-2 flex flex-col items-center justify-center bg-surface border border-border-color rounded-xl hover:border-primary/50 transition-colors cursor-pointer group"
                        >
                          <span className="text-2xl sm:text-3xl text-text-main font-medium font-jp group-hover:text-primary transition-colors leading-none">
                            {item.character}
                          </span>
                          <span className="text-xs text-text-muted mt-1.5 leading-none">
                            {item.romaji}
                          </span>
                        </button>
                      ) : (
                        <div key={`${row}-empty-${idx}`} aria-hidden="true" />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Section 4: Extended Katakana (Foreign loanwords) */}
      {activeTab === 'katakana' && (groupFilter === 'all' || groupFilter === 'extended') && (
        <section className="space-y-4">
          <h2 className="text-base font-bold text-text-main">{t.extTitle}</h2>

          <div className="grid grid-cols-5 gap-2 md:gap-3 text-center text-[11px] font-semibold uppercase tracking-wider text-text-subtle">
            {VOWEL_COLS.map((v) => (
              <div key={v}>{v}</div>
            ))}
          </div>
          <div className="space-y-2 md:space-y-3">
            {extVowelGrid.map(({ row, cells }) => (
              <div key={row} className="grid grid-cols-5 gap-2 md:gap-3">
                {cells.map((item, idx) =>
                  item ? (
                    <button
                      key={item.character}
                      type="button"
                      onClick={() => handleSelectEntry(item)}
                      aria-label={`${item.character} (${item.romaji})`}
                      className="aspect-square flex flex-col items-center justify-center bg-surface border border-border-color rounded-xl hover:border-primary/50 transition-colors cursor-pointer group px-0.5"
                    >
                      <span className="text-xl sm:text-2xl md:text-3xl text-text-main font-medium font-jp group-hover:text-primary transition-colors leading-none">
                        {item.character}
                      </span>
                      <span className="text-[11px] sm:text-xs text-text-muted mt-1 leading-none">
                        {item.romaji}
                      </span>
                    </button>
                  ) : (
                    <div key={`${row}-empty-${idx}`} className="aspect-square" aria-hidden="true" />
                  )
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2 pt-2">
            <p className="text-xs font-semibold text-text-muted">{t.extOtherLabel}</p>
            <div className="grid grid-cols-5 gap-2 md:gap-3">
              {extOtherItems.map((item) => (
                <button
                  key={item.character}
                  type="button"
                  onClick={() => handleSelectEntry(item)}
                  aria-label={`${item.character} (${item.romaji})`}
                  className="aspect-square flex flex-col items-center justify-center bg-surface border border-border-color rounded-xl hover:border-primary/50 transition-colors cursor-pointer group px-0.5"
                >
                  <span className="text-xl sm:text-2xl md:text-3xl text-text-main font-medium font-jp group-hover:text-primary transition-colors leading-none">
                    {item.character}
                  </span>
                  <span className="text-[11px] sm:text-xs text-text-muted mt-1 leading-none">
                    {item.romaji}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Kana Inspector Modal (portal escapes main z-0 stacking context) */}
      {selectedEntry &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/45 p-0 sm:p-4"
            onClick={closeModal}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedEntry.character} (${selectedEntry.romaji})`}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-sm bg-surface border border-border-color rounded-t-3xl sm:rounded-2xl p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-5 shadow-xl space-y-4 max-h-[85vh] overflow-y-auto"
            >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-card-muted text-text-muted">
                {selectedEntry.type === 'hiragana' ? 'Hiragana' : 'Katakana'} ·{' '}
                {getGroupBadge(selectedEntry, t)}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label={t.close}
                className="p-1.5 rounded-lg text-text-muted hover:text-text-main hover:bg-card-muted transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col items-center text-center py-2">
              <div className="text-7xl font-jp font-medium text-text-main leading-none select-none">
                {selectedEntry.character}
              </div>
              <div className="text-2xl font-bold text-primary mt-2">{selectedEntry.romaji}</div>
              {selectedFormula && (
                <div className="text-xs font-medium text-text-muted mt-1 px-2.5 py-0.5 rounded-full bg-card-muted/70">
                  {selectedFormula}
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={!isSupported}
                  onClick={() => speak(selectedEntry.character)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <Volume2 className={`w-4 h-4 ${isPlaying ? 'animate-pulse' : ''}`} />
                  {isPlaying ? t.playing : t.playAudio}
                </button>
                {selectedEntry.svgFile && (
                  <Link
                    href={`/kana/write?char=${encodeURIComponent(selectedEntry.character)}`}
                    onClick={closeModal}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-background border border-border-color text-text-main text-sm font-semibold hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    <PenTool className="w-4 h-4" />
                    {t.practiceThisChar}
                  </Link>
                )}
              </div>
              {!isSupported && (
                <p className="text-xs text-text-muted mt-2">{t.speechFallback}</p>
              )}
            </div>

            {selectedNote && (
              <p className="text-xs leading-relaxed text-text-main bg-background border border-border-color rounded-xl p-3">
                {selectedNote}
              </p>
            )}

            {/* Interactive Base ↔ Tenten ↔ Maru Switcher */}
            {familyOptions.length > 0 && (
              <div className="space-y-2 pt-1 border-t border-border-color">
                <p className="text-xs font-semibold text-text-muted">{t.transformLabel}</p>
                <div className={`grid gap-2 ${familyOptions.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
                  {familyOptions.map((opt) => {
                    const isCurrent = opt.entry.character === selectedEntry.character
                    return (
                      <button
                        key={opt.entry.character}
                        type="button"
                        onClick={() => handleSelectEntry(opt.entry)}
                        aria-pressed={isCurrent}
                        className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl border transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-primary/10 border-primary text-primary'
                            : 'bg-background border-border-color text-text-main hover:border-primary/40'
                        }`}
                      >
                        <span className="text-[10px] font-semibold opacity-80 leading-none mb-1">
                          {opt.label}
                        </span>
                        <span className="text-2xl font-jp font-medium leading-none">
                          {opt.entry.character}
                        </span>
                        <span className="text-[11px] opacity-80 mt-1 leading-none">
                          {opt.entry.romaji}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Related Yōon combinations */}
            {relatedYoon.length > 0 && (
              <div className="space-y-2 pt-1 border-t border-border-color">
                <p className="text-xs font-semibold text-text-muted">{t.relatedYoonLabel}</p>
                <div className="grid grid-cols-3 gap-2">
                  {relatedYoon.map((item) => (
                    <button
                      key={item.character}
                      type="button"
                      onClick={() => handleSelectEntry(item)}
                      className="flex flex-col items-center justify-center py-2 rounded-xl border border-border-color bg-background hover:border-primary/40 transition-colors cursor-pointer"
                    >
                      <span className="text-xl font-jp font-medium text-text-main leading-none">
                        {item.character}
                      </span>
                      <span className="text-[11px] text-text-muted mt-1 leading-none">
                        {item.romaji}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}
