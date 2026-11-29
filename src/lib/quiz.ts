import type { KanjiEntry } from '@/lib/types'

export const JLPT_QUIZ_LEVELS = [
  {
    level: 5,
    label: 'N5',
    title: 'Pemula',
    titleEn: 'Beginner',
    subtitle: '79 kanji dasar',
    subtitleEn: '79 basic kanji',
    emoji: '🌱',
    color: 'text-success',
    badge: 'bg-success/15 text-success',
    accentBg: 'bg-success',
  },
  {
    level: 4,
    label: 'N4',
    title: 'Dasar',
    titleEn: 'Elementary',
    subtitle: '166 kanji sehari-hari',
    subtitleEn: '166 everyday kanji',
    emoji: '🌿',
    color: 'text-secondary',
    badge: 'bg-secondary/15 text-secondary',
    accentBg: 'bg-secondary',
  },
  {
    level: 3,
    label: 'N3',
    title: 'Menengah',
    titleEn: 'Intermediate',
    subtitle: '367 kanji teks umum',
    subtitleEn: '367 general kanji',
    emoji: '🌸',
    color: 'text-warning',
    badge: 'bg-warning/15 text-warning',
    accentBg: 'bg-warning',
  },
  {
    level: 2,
    label: 'N2',
    title: 'Lanjutan',
    titleEn: 'Advanced',
    subtitle: '367 kanji bacaan luas',
    subtitleEn: '367 broad reading kanji',
    emoji: '🏯',
    color: 'text-sakura',
    badge: 'bg-sakura/15 text-sakura',
    accentBg: 'bg-sakura',
  },
  {
    level: 1,
    label: 'N1',
    title: 'Mahir',
    titleEn: 'Expert',
    subtitle: '1232 kanji tingkat lanjut',
    subtitleEn: '1232 advanced kanji',
    emoji: '⛩️',
    color: 'text-primary',
    badge: 'bg-primary/15 text-primary',
    accentBg: 'bg-primary',
  },
] as const

/** Parse `"n5"`..`"n1"` or `"5"`..`"1"` into integer JLPT level (1..5), or null if invalid. */
export function parseJlptQuizLevel(raw: string | undefined): number | null {
  if (!raw) return null
  const normalized = raw.trim().toLowerCase().replace(/^n/, '')
  if (!/^[1-5]$/.test(normalized)) return null
  return parseInt(normalized, 10)
}

/**
 * Return a Fisher-Yates shuffled shallow copy without mutating the input array.
 */
export function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function hasJapanese(text: string): boolean {
  return /[\u4e00-\u9fff\u3040-\u30ff]/.test(text)
}

export function isKanjiLike(text: string): boolean {
  return text.length <= 6 && hasJapanese(text)
}

export function getKanjiOptionFontSize(text: string): string {
  const len = text.length
  if (len <= 1) return 'text-3xl sm:text-4xl md:text-5xl'
  if (len === 2) return 'text-xl sm:text-2xl md:text-3xl'
  if (len === 3) return 'text-base sm:text-lg md:text-xl'
  if (len === 4) return 'text-sm sm:text-base md:text-lg'
  return 'text-xs sm:text-sm md:text-base'
}

export interface FlashCard {
  character: string
  answer: string // Indonesian meaning (first meaning)
}

export interface MCQQuestion {
  character: string
  mode: 'meaning' | 'onyomi' | 'kunyomi'
  prompt: string
  options: string[] // 4 options shuffled
  correctIndex: number
}

export function buildFlashCards(entries: KanjiEntry[], lang: 'id' | 'en' = 'id'): FlashCard[] {
  return entries.map((e) => ({
    character: e.character,
    answer: lang === 'id' && e.meanings_id && e.meanings_id.length > 0 ? e.meanings_id[0] : e.meanings[0],
  }))
}

function getMeaning(entry: KanjiEntry, lang: 'id' | 'en') {
  return lang === 'id' && entry.meanings_id && entry.meanings_id.length > 0 ? entry.meanings_id[0] : entry.meanings[0];
}

export function buildMCQQuestions(entries: KanjiEntry[], lang: 'id' | 'en' = 'id'): MCQQuestion[] {
  const shuffledEntries = shuffle(entries)

  return shuffledEntries.map((entry) => {
    // 5 Variations
    const modes = [
      'meaning', 'onyomi', 'kunyomi', 
      'reverse_meaning', 'reverse_reading'
    ]
    
    // Filter valid modes for this specific kanji
    const validModes = modes.filter(m => {
      if (m === 'onyomi' && entry.readings_on.length === 0) return false;
      if (m === 'kunyomi' && entry.readings_kun.length === 0) return false;
      return true;
    })
    
    const mode = validModes[Math.floor(Math.random() * validModes.length)]

    let correctAnswer: string = ''
    let prompt: string = ''
    let pool: string[] = []
    let displayChar: string = entry.character

    const currentMeaning = getMeaning(entry, lang)

    if (mode === 'meaning') {
      // Variasi 1: Kanji -> Arti
      prompt = lang === 'id'
        ? `Apa arti dari kanji "${entry.character}"?`
        : `What is the meaning of kanji "${entry.character}"?`
      correctAnswer = currentMeaning
      pool = entries.filter((e) => e.character !== entry.character).map((e) => getMeaning(e, lang))
    } else if (mode === 'onyomi') {
      // Variasi 2: Kanji -> On'yomi
      prompt = lang === 'id'
        ? `Bagaimana cara baca On'yomi (Katakana) dari "${entry.character}"?`
        : `What is the On'yomi reading of "${entry.character}"?`
      correctAnswer = entry.readings_on[0]
      pool = entries.filter((e) => e.character !== entry.character && e.readings_on.length > 0).map((e) => e.readings_on[0])
    } else if (mode === 'kunyomi') {
      // Variasi 3: Kanji -> Kun'yomi
      prompt = lang === 'id'
        ? `Bagaimana cara baca Kun'yomi (Hiragana) dari "${entry.character}"?`
        : `What is the Kun'yomi reading of "${entry.character}"?`
      correctAnswer = entry.readings_kun[0]
      pool = entries.filter((e) => e.character !== entry.character && e.readings_kun.length > 0).map((e) => e.readings_kun[0])
    } else if (mode === 'reverse_meaning') {
      // Variasi 4: Arti -> Kanji
      displayChar = '?'
      prompt = lang === 'id'
        ? `Manakah kanji yang memiliki arti "${currentMeaning}"?`
        : `Which kanji has the meaning "${currentMeaning}"?`
      correctAnswer = entry.character
      pool = entries.filter((e) => e.character !== entry.character).map((e) => e.character)
    } else if (mode === 'reverse_reading') {
      // Variasi 5: Bacaan -> Kanji
      displayChar = '?'
      const hasOn = entry.readings_on.length > 0
      const hasKun = entry.readings_kun.length > 0
      const useOn = hasOn && (!hasKun || Math.random() > 0.5)
      const reading = useOn ? entry.readings_on[0] : entry.readings_kun[0]
      const type = useOn ? "On'yomi" : "Kun'yomi"
      
      prompt = lang === 'id'
        ? `Kanji apakah yang memiliki bacaan ${type} "${reading}"?`
        : `Which kanji has the ${type} reading "${reading}"?`
      correctAnswer = entry.character
      pool = entries.filter((e) => e.character !== entry.character).map((e) => e.character)
    }

    // Pick 3 unique wrong answers
    const wrongAnswers: string[] = []
    const shuffledPool = shuffle(pool.filter(Boolean))

    for (const wrong of shuffledPool) {
      if (!wrongAnswers.includes(wrong) && wrong !== correctAnswer) {
        wrongAnswers.push(wrong)
      }
      if (wrongAnswers.length === 3) break;
    }
    while (wrongAnswers.length < 3) wrongAnswers.push('—')

    // Shuffle all 4 options
    const allOptions = shuffle([correctAnswer, ...wrongAnswers])
    const correctIndex = allOptions.indexOf(correctAnswer)

    return { 
      character: displayChar, 
      mode: mode as MCQQuestion['mode'], 
      prompt, 
      options: allOptions, 
      correctIndex 
    }
  })
}
