'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  History,
  PenTool,
  Play,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { QuizRecap } from '@/components/QuizRecap'
import { useJapaneseSpeech } from '@/hooks/useJapaneseSpeech'
import { shuffle } from '@/lib/quiz'
import { saveQuizAttempt, type QuizAnswerRecord } from '@/lib/quiz-history'
import type { KanaEntry, KanaGroup, KanaType } from '@/lib/types'

export interface KanaAttemptSummary {
  id: string
  mode: string | null
  refId: string | null
  score: number
  total: number
  createdAt: string
}

interface Props {
  data: KanaEntry[]
  isLoggedIn: boolean
  initialDbAttempts: KanaAttemptSummary[]
}

type ScriptChoice = KanaType | 'mixed'
type QuizMode = 'char_to_romaji' | 'romaji_to_char' | 'audio_to_char' | 'mixed'
type SingleMode = Exclude<QuizMode, 'mixed'>
type QuestionCount = 10 | 20 | 'all'
type Phase = 'setup' | 'playing' | 'done'

interface KanaQuestion {
  entry: KanaEntry
  mode: SingleMode
  options: Array<{ entry: KanaEntry; label: string }>
  correctIndex: number
  promptLabel: string
}

const LOCAL_SCORES_KEY = 'kanjipaham-kana-scores'
const MAX_ALL_QUESTIONS = 50

const COPY = {
  id: {
    back: 'Kembali ke Kana',
    title: 'Ujian Kana',
    subtitle: 'Uji hafalan Hiragana & Katakana dengan soal acak & suara.',
    scriptLabel: 'Pilih Aksara',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    mixed: 'Campur',
    groupLabel: 'Cakupan Huruf',
    gojuon: 'Dasar',
    dakuten: 'Tenten & Maru',
    yoon: 'Gabungan',
    extended: 'Serapan',
    modeLabel: 'Mode Soal',
    modeCharToRomaji: 'Huruf → Romaji',
    modeRomajiToChar: 'Romaji → Huruf',
    modeAudioToChar: 'Dengar → Huruf',
    modeMixed: 'Campur Semua',
    countLabel: 'Jumlah Soal',
    allCap: 'Semua (maks. 50)',
    start: 'Mulai Ujian',
    availableHint: (n: number) => `${n} huruf tersedia`,
    needAtLeast4: 'Pilih minimal 4 huruf untuk memulai ujian.',
    audioPromptHint: 'Dengarkan suara lalu pilih huruf yang sesuai',
    replay: 'Putar ulang',
    playing: 'Memutar...',
    romajiPromptHint: 'Pilih huruf yang berbunyi:',
    charPromptHint: 'Pilih cara baca untuk huruf:',
    correct: 'Benar!',
    wrong: 'Kurang tepat',
    next: 'Lanjut',
    finish: 'Lihat Hasil',
    keyboardHint: 'Tekan angka 1–4 untuk menjawab, Enter untuk lanjut.',
    scoreLabel: 'Skor Kamu',
    retryWrong: (n: number) => `Ulangi yang Salah (${n})`,
    newExam: 'Ujian Baru',
    practiceWrite: 'Latihan Menulis',
    recentTitle: 'Riwayat Skor',
    savedDb: 'Tersimpan di akunmu',
    savedLocal: 'Tersimpan di browser ini',
    guestTip: 'Masuk ke akun agar riwayat & skor ujian tersimpan otomatis.',
    bestBadge: 'Terbaik',
    emptyHistory: 'Belum ada riwayat ujian Kana.',
    msgGreat: 'Mantap! Hafalan kanamu sudah sangat kuat.',
    msgGood: 'Bagus sekali! Sedikit latihan lagi pasti makin lancar.',
    msgKeep: 'Terus latihan ya! Coba ulangi huruf yang masih salah.',
    questionCounter: (curr: number, total: number) => `Soal ${curr}/${total}`,
  },
  en: {
    back: 'Back to Kana',
    title: 'Kana Exam',
    subtitle: 'Test your Hiragana & Katakana mastery with random quizzes & audio.',
    scriptLabel: 'Select Script',
    hiragana: 'Hiragana',
    katakana: 'Katakana',
    mixed: 'Mixed',
    groupLabel: 'Character Groups',
    gojuon: 'Basic',
    dakuten: 'Tenten & Maru',
    yoon: 'Combinations',
    extended: 'Loanwords',
    modeLabel: 'Quiz Mode',
    modeCharToRomaji: 'Kana → Romaji',
    modeRomajiToChar: 'Romaji → Kana',
    modeAudioToChar: 'Listen → Kana',
    modeMixed: 'Mixed Modes',
    countLabel: 'Questions',
    allCap: 'All (max 50)',
    start: 'Start Exam',
    availableHint: (n: number) => `${n} characters available`,
    needAtLeast4: 'Select at least 4 characters to start the exam.',
    audioPromptHint: 'Listen carefully and choose the matching kana',
    replay: 'Replay sound',
    playing: 'Playing...',
    romajiPromptHint: 'Choose the kana pronounced:',
    charPromptHint: 'Choose the reading for:',
    correct: 'Correct!',
    wrong: 'Not quite',
    next: 'Next',
    finish: 'See Results',
    keyboardHint: 'Press 1–4 to answer, Enter for next.',
    scoreLabel: 'Your Score',
    retryWrong: (n: number) => `Retry Mistakes (${n})`,
    newExam: 'New Exam',
    practiceWrite: 'Writing Practice',
    recentTitle: 'Score History',
    savedDb: 'Saved to your account',
    savedLocal: 'Saved in this browser',
    guestTip: 'Sign in so your exam history and scores are saved to your account.',
    bestBadge: 'Best',
    emptyHistory: 'No Kana exam history yet.',
    msgGreat: 'Awesome! Your kana recall is rock solid.',
    msgGood: 'Great job! A bit more practice and you will nail it.',
    msgKeep: 'Keep going! Try retrying the ones you missed.',
    questionCounter: (curr: number, total: number) => `Question ${curr}/${total}`,
  },
} as const

function displayRomaji(entry: KanaEntry): string {
  if (entry.character === 'ぢ' || entry.character === 'ヂ') return 'ji (di)'
  if (entry.character === 'づ' || entry.character === 'ヅ') return 'zu (du)'
  return entry.romaji
}

function formatScriptLabel(refId: string | null, t: (typeof COPY)['id'] | (typeof COPY)['en']) {
  if (refId === 'hiragana') return t.hiragana
  if (refId === 'katakana') return t.katakana
  return t.mixed
}

function formatModeLabel(mode: string | null, t: (typeof COPY)['id'] | (typeof COPY)['en']) {
  if (mode === 'char_to_romaji') return t.modeCharToRomaji
  if (mode === 'romaji_to_char') return t.modeRomajiToChar
  if (mode === 'audio_to_char') return t.modeAudioToChar
  return t.modeMixed
}

function pickDistractors(target: KanaEntry, pool: KanaEntry[], mode: SingleMode): KanaEntry[] {
  const labelOf = (e: KanaEntry) => (mode === 'char_to_romaji' ? displayRomaji(e) : e.character)
  const usedLabels = new Set<string>([labelOf(target)])

  const candidates = pool.filter((e) => e.character !== target.character)
  const sameScript = candidates.filter((e) => e.type === target.type)

  // Prefer closely related distractors (same base family, same row, or same vowel col)
  const related = shuffle(
    sameScript.filter(
      (e) =>
        (target.baseChar && (e.baseChar === target.baseChar || e.character === target.baseChar)) ||
        (e.baseChar && e.baseChar === target.character) ||
        e.row === target.row ||
        (e.group === target.group && e.col === target.col)
    )
  )
  const fallback = shuffle(candidates)

  const chosen: KanaEntry[] = []
  for (const item of [...related, ...fallback]) {
    if (chosen.length >= 3) break
    const lbl = labelOf(item)
    if (usedLabels.has(lbl)) continue
    usedLabels.add(lbl)
    chosen.push(item)
  }
  return chosen
}

function buildQuestions(
  targets: KanaEntry[],
  distractorPool: KanaEntry[],
  mode: QuizMode,
  isId: boolean
): KanaQuestion[] {
  const singleModes: SingleMode[] = ['char_to_romaji', 'romaji_to_char', 'audio_to_char']

  return targets.map((entry, idx) => {
    const qMode: SingleMode =
      mode === 'mixed' ? singleModes[idx % singleModes.length] : mode

    const distractors = pickDistractors(entry, distractorPool, qMode)
    const optionEntries = shuffle([entry, ...distractors])
    const options = optionEntries.map((item) => ({
      entry: item,
      label: qMode === 'char_to_romaji' ? displayRomaji(item) : item.character,
    }))
    const correctIndex = optionEntries.findIndex((item) => item.character === entry.character)

    const promptLabel =
      qMode === 'char_to_romaji'
        ? entry.character
        : qMode === 'romaji_to_char'
          ? displayRomaji(entry)
          : isId
            ? `🔊 Dengarkan suara (${entry.type === 'hiragana' ? 'Hiragana' : 'Katakana'})`
            : `🔊 Listen (${entry.type === 'hiragana' ? 'Hiragana' : 'Katakana'})`

    return { entry, mode: qMode, options, correctIndex, promptLabel }
  })
}

function readLocalAttempts(): KanaAttemptSummary[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(LOCAL_SCORES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((x): x is KanaAttemptSummary => Boolean(x && typeof x === 'object' && 'score' in x && 'total' in x))
      .slice(0, 10)
  } catch {
    return []
  }
}

export function KanaQuizClient({ data, isLoggedIn, initialDbAttempts }: Props) {
  const { lang } = useLanguage()
  const isId = lang === 'id'
  const t = COPY[lang]
  const { speak, stop, isPlaying, isSupported } = useJapaneseSpeech()

  const [phase, setPhase] = useState<Phase>('setup')
  const [scriptChoice, setScriptChoice] = useState<ScriptChoice>('hiragana')
  const [selectedGroups, setSelectedGroups] = useState<KanaGroup[]>(['gojuon', 'dakuten'])
  const [quizMode, setQuizMode] = useState<QuizMode>('char_to_romaji')
  const [questionCount, setQuestionCount] = useState<QuestionCount>(10)

  const [questions, setQuestions] = useState<KanaQuestion[]>([])
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null)
  const [records, setRecords] = useState<QuizAnswerRecord[]>([])
  const [attempts, setAttempts] = useState<KanaAttemptSummary[]>(initialDbAttempts)

  const startedAtRef = useRef<number>(0)
  const questionStartRef = useRef<number>(0)

  // Hydrate guest score history from localStorage when not logged in
  useEffect(() => {
    if (isLoggedIn) return
    const rafId = window.requestAnimationFrame(() => {
      setAttempts(readLocalAttempts())
    })
    return () => window.cancelAnimationFrame(rafId)
  }, [isLoggedIn])

  const filteredPool = useMemo(() => {
    return data.filter((entry) => {
      if (scriptChoice !== 'mixed' && entry.type !== scriptChoice) return false
      if (!selectedGroups.includes(entry.group)) return false
      return true
    })
  }, [data, scriptChoice, selectedGroups])

  const distractorPool = useMemo(() => {
    if (filteredPool.length >= 4) return filteredPool
    return scriptChoice === 'mixed' ? data : data.filter((e) => e.type === scriptChoice)
  }, [data, filteredPool, scriptChoice])

  const bestPct = useMemo(() => {
    if (attempts.length === 0) return null
    return Math.max(...attempts.map((a) => (a.total > 0 ? Math.round((a.score / a.total) * 100) : 0)))
  }, [attempts])

  const toggleGroup = (g: KanaGroup) => {
    setSelectedGroups((prev) => {
      if (prev.includes(g)) {
        return prev.length > 1 ? prev.filter((item) => item !== g) : prev
      }
      return [...prev, g]
    })
  }

  const startRound = (targetEntries?: KanaEntry[]) => {
    const baseEntries = targetEntries && targetEntries.length > 0 ? targetEntries : filteredPool
    if (baseEntries.length === 0) return

    const desired =
      targetEntries && targetEntries.length > 0
        ? targetEntries.length
        : questionCount === 'all'
          ? Math.min(baseEntries.length, MAX_ALL_QUESTIONS)
          : Math.min(baseEntries.length, questionCount)

    const picked = shuffle(baseEntries).slice(0, desired)
    const built = buildQuestions(picked, distractorPool.length >= 4 ? distractorPool : data, quizMode, isId)

    setQuestions(built)
    setCurrentIdx(0)
    setSelectedOpt(null)
    setRecords([])
    startedAtRef.current = Date.now()
    questionStartRef.current = Date.now()
    setPhase('playing')
  }

  const currentQuestion = questions[currentIdx]

  // Auto-play audio for listening mode questions
  useEffect(() => {
    if (phase !== 'playing' || !currentQuestion || currentQuestion.mode !== 'audio_to_char') return
    if (!isSupported) return
    const timer = window.setTimeout(() => {
      speak(currentQuestion.entry.character)
    }, 150)
    return () => {
      window.clearTimeout(timer)
      stop()
    }
  }, [phase, currentIdx, currentQuestion, isSupported, speak, stop])

  const finishRound = useCallback(
    (finalRecords: QuizAnswerRecord[]) => {
      const score = finalRecords.filter((r) => r.isCorrect).length
      const total = finalRecords.length
      const summary: KanaAttemptSummary = {
        id: `${Date.now()}`,
        mode: quizMode,
        refId: scriptChoice,
        score,
        total,
        createdAt: new Date().toISOString(),
      }

      if (isLoggedIn) {
        saveQuizAttempt({
          source: 'KANA_EXAM',
          mode: quizMode,
          refId: scriptChoice,
          startedAtMs: startedAtRef.current,
          answers: finalRecords,
        })
        setAttempts((prev) => [summary, ...prev].slice(0, 10))
      } else {
        try {
          const next = [summary, ...readLocalAttempts()].slice(0, 10)
          localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(next))
          setAttempts(next)
        } catch {
          setAttempts((prev) => [summary, ...prev].slice(0, 10))
        }
      }

      setPhase('done')
    },
    [isLoggedIn, quizMode, scriptChoice]
  )

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (!currentQuestion || selectedOpt !== null) return
      setSelectedOpt(optIdx)

      const timeMs = Math.max(0, Date.now() - questionStartRef.current)
      const picked = currentQuestion.options[optIdx]
      const correct = currentQuestion.options[currentQuestion.correctIndex]
      const isCorrect = optIdx === currentQuestion.correctIndex
      const note = isId ? currentQuestion.entry.note_id : currentQuestion.entry.note_en

      const rec: QuizAnswerRecord = {
        itemKey: currentQuestion.entry.character,
        category: `${currentQuestion.entry.type}:${currentQuestion.mode}`,
        prompt: currentQuestion.promptLabel,
        selectedText: picked.label,
        correctText: correct.label,
        selectedIndex: optIdx,
        correctIndex: currentQuestion.correctIndex,
        isCorrect,
        timeMs,
        explanation: note,
      }

      setRecords((prev) => [...prev, rec])

      if (currentQuestion.mode !== 'audio_to_char' && isSupported) {
        speak(currentQuestion.entry.character)
      }
    },
    [currentQuestion, selectedOpt, isId, isSupported, speak]
  )

  const handleNext = useCallback(() => {
    if (selectedOpt === null) return
    stop()
    if (currentIdx + 1 >= questions.length) {
      finishRound(records)
      return
    }
    setCurrentIdx((idx) => idx + 1)
    setSelectedOpt(null)
    questionStartRef.current = Date.now()
  }, [selectedOpt, currentIdx, questions.length, finishRound, records, stop])

  // Keyboard shortcuts: 1-4 select option, Enter next
  useEffect(() => {
    if (phase !== 'playing') return
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedOpt === null) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1
          if (currentQuestion && idx < currentQuestion.options.length) {
            handleSelectOption(idx)
          }
        }
      } else if (e.key === 'Enter') {
        e.preventDefault()
        handleNext()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phase, selectedOpt, currentQuestion, handleSelectOption, handleNext])

  const wrongEntries = useMemo(() => {
    const wrongChars = new Set(records.filter((r) => !r.isCorrect).map((r) => r.itemKey))
    return data.filter((e) => wrongChars.has(e.character))
  }, [records, data])

  const groupChoices: Array<{ id: KanaGroup; label: string }> = [
    { id: 'gojuon', label: t.gojuon },
    { id: 'dakuten', label: t.dakuten },
    { id: 'yoon', label: t.yoon },
  ]
  if (scriptChoice !== 'hiragana') {
    groupChoices.push({ id: 'extended', label: t.extended })
  }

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
          href="/kana/write"
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border border-border-color bg-surface text-text-main hover:border-primary/50 hover:text-primary transition-colors"
        >
          <PenTool className="w-3.5 h-3.5" />
          {t.practiceWrite}
        </Link>
      </div>

      {/* SETUP PHASE */}
      {phase === 'setup' && (
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-main">{t.title}</h1>
              <p className="text-sm text-text-muted mt-0.5">{t.subtitle}</p>
            </div>
          </div>

          <div className="bg-surface border border-border-color rounded-2xl p-4 sm:p-5 space-y-5 shadow-sm">
            {/* Script */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                {t.scriptLabel}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'hiragana', label: t.hiragana },
                    { id: 'katakana', label: t.katakana },
                    { id: 'mixed', label: t.mixed },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScriptChoice(opt.id)}
                    aria-pressed={scriptChoice === opt.id}
                    className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      scriptChoice === opt.id
                        ? 'bg-primary text-white border-primary'
                        : 'bg-background text-text-main border-border-color hover:border-primary/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Groups */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  {t.groupLabel}
                </p>
                <span className="text-xs font-medium text-text-subtle">
                  {t.availableHint(filteredPool.length)}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {groupChoices.map((g) => {
                  const active = selectedGroups.includes(g.id)
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => toggleGroup(g.id)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-primary/10 text-primary border-primary/50'
                          : 'bg-background text-text-muted border-border-color hover:text-text-main'
                      }`}
                    >
                      {g.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Mode */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                {t.modeLabel}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'char_to_romaji', label: t.modeCharToRomaji },
                    { id: 'romaji_to_char', label: t.modeRomajiToChar },
                    { id: 'audio_to_char', label: t.modeAudioToChar },
                    { id: 'mixed', label: t.modeMixed },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setQuizMode(m.id)}
                    aria-pressed={quizMode === m.id}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      quizMode === m.id
                        ? 'bg-primary/10 text-primary border-primary/50'
                        : 'bg-background text-text-main border-border-color hover:border-primary/40'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count */}
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                {t.countLabel}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 10, label: '10' },
                    { id: 20, label: '20' },
                    { id: 'all', label: t.allCap },
                  ] as const
                ).map((c) => (
                  <button
                    key={String(c.id)}
                    type="button"
                    onClick={() => setQuestionCount(c.id)}
                    aria-pressed={questionCount === c.id}
                    className={`py-2 px-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      questionCount === c.id
                        ? 'bg-primary/10 text-primary border-primary/50'
                        : 'bg-background text-text-main border-border-color hover:border-primary/40'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredPool.length < 4 && (
              <p className="text-xs text-error font-medium">{t.needAtLeast4}</p>
            )}

            <button
              type="button"
              disabled={filteredPool.length < 4}
              onClick={() => startRound()}
              className="w-full py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-hover disabled:opacity-50 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              {t.start}
            </button>
          </div>

          {/* Score History (DB when logged in, localStorage when guest) */}
          <section className="bg-surface border border-border-color rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <History className="w-4 h-4 text-primary" />
                <h2 className="text-sm font-bold text-text-main">{t.recentTitle}</h2>
              </div>
              <div className="flex items-center gap-2">
                {bestPct !== null && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-success/15 text-success">
                    {t.bestBadge}: {bestPct}%
                  </span>
                )}
                <span className="text-[11px] text-text-subtle">
                  {isLoggedIn ? t.savedDb : t.savedLocal}
                </span>
              </div>
            </div>

            {!isLoggedIn && (
              <p className="text-xs text-text-muted bg-card-muted/50 border border-border-color rounded-xl px-3 py-2">
                {t.guestTip}{' '}
                <Link href="/auth/login" className="font-semibold text-primary hover:underline">
                  {isId ? 'Masuk' : 'Sign in'}
                </Link>
              </p>
            )}

            {attempts.length === 0 ? (
              <p className="text-xs text-text-muted">{t.emptyHistory}</p>
            ) : (
              <div className="space-y-2">
                {attempts.slice(0, 5).map((a) => {
                  const pct = a.total > 0 ? Math.round((a.score / a.total) * 100) : 0
                  return (
                    <div
                      key={a.id}
                      className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-background border border-border-color text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-text-main truncate">
                          {formatScriptLabel(a.refId, t)} · {formatModeLabel(a.mode, t)}
                        </p>
                        <p className="text-[11px] text-text-subtle">
                          {new Date(a.createdAt).toLocaleDateString(isId ? 'id-ID' : 'en-US', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 font-bold px-2.5 py-1 rounded-lg ${
                          pct >= 80
                            ? 'bg-success/15 text-success'
                            : pct >= 50
                              ? 'bg-warning/15 text-warning'
                              : 'bg-error/15 text-error'
                        }`}
                      >
                        {a.score}/{a.total} ({pct}%)
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* PLAYING PHASE */}
      {phase === 'playing' && currentQuestion && (
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-text-muted">
              <span>{t.questionCounter(currentIdx + 1, questions.length)}</span>
              <span>
                {records.filter((r) => r.isCorrect).length} {isId ? 'benar' : 'correct'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-card-muted overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{
                  width: `${Math.round(((currentIdx + (selectedOpt !== null ? 1 : 0)) / questions.length) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="bg-surface border border-border-color rounded-3xl p-6 text-center space-y-4 shadow-sm">
            <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">
              {currentQuestion.mode === 'audio_to_char'
                ? t.audioPromptHint
                : currentQuestion.mode === 'romaji_to_char'
                  ? t.romajiPromptHint
                  : t.charPromptHint}
            </p>

            {currentQuestion.mode === 'audio_to_char' ? (
              <div className="py-4 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => speak(currentQuestion.entry.character)}
                  disabled={!isSupported}
                  className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center shadow-md hover:bg-primary-hover disabled:opacity-50 transition-transform active:scale-95 cursor-pointer"
                  aria-label={t.replay}
                >
                  <Volume2 className={`w-9 h-9 ${isPlaying ? 'animate-pulse' : ''}`} />
                </button>
                <span className="text-xs font-medium text-text-muted">
                  {isPlaying ? t.playing : t.replay}
                </span>
              </div>
            ) : currentQuestion.mode === 'romaji_to_char' ? (
              <div className="py-4 text-5xl sm:text-6xl font-bold text-primary">
                {displayRomaji(currentQuestion.entry)}
              </div>
            ) : (
              <div className="py-2 text-7xl sm:text-8xl font-jp font-medium text-text-main leading-none">
                {currentQuestion.entry.character}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-2">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOpt === idx
                const isCorrectOpt = idx === currentQuestion.correctIndex
                let styleClass =
                  'bg-background border-border-color text-text-main hover:border-primary/50'
                if (selectedOpt !== null) {
                  if (isCorrectOpt) {
                    styleClass = 'bg-success/12 border-success text-success'
                  } else if (isSelected) {
                    styleClass = 'bg-error/12 border-error text-error'
                  } else {
                    styleClass = 'bg-background border-border-color/50 text-text-subtle opacity-60'
                  }
                }

                return (
                  <button
                    key={`${opt.entry.character}-${idx}`}
                    type="button"
                    disabled={selectedOpt !== null}
                    onClick={() => handleSelectOption(idx)}
                    className={`relative py-4 px-3 rounded-2xl border-2 font-semibold transition-all cursor-pointer disabled:cursor-default ${styleClass}`}
                  >
                    <span className="absolute top-1.5 left-2.5 text-[10px] font-bold opacity-55">
                      {idx + 1}
                    </span>
                    <span
                      className={
                        currentQuestion.mode === 'char_to_romaji'
                          ? 'text-xl sm:text-2xl'
                          : 'text-3xl sm:text-4xl font-jp font-medium'
                      }
                    >
                      {opt.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {selectedOpt !== null && (
              <div className="pt-3 space-y-3">
                <div
                  className={`rounded-2xl p-3 text-left text-xs sm:text-sm border flex items-start gap-2.5 ${
                    selectedOpt === currentQuestion.correctIndex
                      ? 'bg-success/10 border-success/30 text-success'
                      : 'bg-error/10 border-error/30 text-error'
                  }`}
                >
                  {selectedOpt === currentQuestion.correctIndex ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1 text-text-main">
                    <p className="font-bold">
                      {selectedOpt === currentQuestion.correctIndex ? t.correct : t.wrong}{' '}
                      <span className="font-jp font-medium">
                        {currentQuestion.entry.character} = {displayRomaji(currentQuestion.entry)}
                      </span>
                    </p>
                    {(isId ? currentQuestion.entry.note_id : currentQuestion.entry.note_en) && (
                      <p className="text-xs text-text-muted">
                        {isId ? currentQuestion.entry.note_id : currentQuestion.entry.note_en}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-primary-hover transition-colors cursor-pointer"
                >
                  {currentIdx + 1 >= questions.length ? t.finish : t.next}
                </button>
              </div>
            )}
          </div>

          <p className="hidden sm:block text-center text-xs text-text-subtle">{t.keyboardHint}</p>
        </div>
      )}

      {/* DONE / RECAP PHASE */}
      {phase === 'done' && (
        <div>
          <div className="bg-surface border border-border-color rounded-3xl p-6 text-center space-y-4 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
              {t.scoreLabel}
            </p>
            {(() => {
              const score = records.filter((r) => r.isCorrect).length
              const total = records.length
              const pct = total > 0 ? Math.round((score / total) * 100) : 0
              const msg = pct >= 85 ? t.msgGreat : pct >= 60 ? t.msgGood : t.msgKeep
              return (
                <>
                  <div className="text-5xl font-bold text-primary">{pct}%</div>
                  <p className="text-base font-semibold text-text-main">
                    {score} / {total}
                  </p>
                  <p className="text-sm text-text-muted">{msg}</p>
                  <p className="text-[11px] text-text-subtle">
                    {isLoggedIn ? t.savedDb : t.savedLocal}
                  </p>
                </>
              )
            })()}

            <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
              {wrongEntries.length > 0 && (
                <button
                  type="button"
                  onClick={() => startRound(wrongEntries)}
                  className="px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t.retryWrong(wrongEntries.length)}
                </button>
              )}
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="px-4 py-2.5 rounded-xl border border-border-color bg-background text-text-main text-sm font-semibold hover:border-primary/40 transition-colors cursor-pointer"
              >
                {t.newExam}
              </button>
            </div>
          </div>

          <QuizRecap records={records} lang={lang} />
        </div>
      )}
    </div>
  )
}
