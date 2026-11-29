/**
 * src/lib/types.ts
 *
 * Shared TypeScript types for the KanjiPaham app.
 */

// ── Kanji ─────────────────────────────────────────────────────────────────────

export interface KanjiSoundHook {
  r: string;
  hook: string;
  emoji?: string;
}

export interface VocabExample {
  ja: string;
  furigana?: string;
  en: string;
  tatoebaId?: number;
  audioUrl?: string;
}

export interface KanjiVocab {
  word: string;
  reading: string;
  meanings: string[];
  meanings_id?: string[];
  mnemonic?: string;
  audioUrl?: string;
  examples?: VocabExample[];
}

export interface KanjiEntry {
  /** The kanji character itself, e.g. "日" */
  character: string;
  strokes: number;
  grade: number | null;
  /** Newspaper frequency rank (lower = more common). null if unknown. */
  freq: number | null;
  /** JLPT level: 5 = N5 (beginner) … 1 = N1 (advanced) */
  jlpt: number;
  /** English meanings from the source dataset */
  meanings: string[];
  meanings_id?: string[];
  /** On'yomi (Chinese-derived) readings in katakana */
  readings_on: string[];
  /** Kun'yomi (Japanese-native) readings in hiragana */
  readings_kun: string[];
  /** KanjiVG SVG filename, e.g. "065e5.svg" */
  svgFile: string;
  /** 1-based group index within the JLPT level; 10 kanji per subLevel */
  subLevel: number;
  /** Short mnemonic keyword & story from kanji_mnemonic (CC BY-SA 4.0) */
  keyword?: string;
  mnemonic?: string;
  components?: string[];
  /** Japanese radical/component glyphs from KRADFILE/RADKFILE (CC BY-SA 4.0) */
  radicals?: string[];
  soundHooks?: KanjiSoundHook[];
  /** Vocabulary examples from OpenJLPT & kanji_mnemonic */
  vocab?: KanjiVocab[];
}

export interface RadicalEntry {
  radical: string;
  strokeCount: number;
  classicalNumber: number | null;
  meanings: string[];
  kanjiChars: string[];
}

export interface KanjiReferenceItem {
  character: string;
  jlpt: number;
  subLevel: number;
  meanings: string[];
  meanings_id?: string[];
  readings_on: string[];
  readings_kun: string[];
}

// ── Exercises (Dokkai & Contextual Vocab) ─────────────────────────────────────

export interface DokkaiQuestion {
  orderIdx: number;
  prompt: string;
  options: string[];
  optsEn: string[];
  answer: number;
  why?: string;
  wrong?: Record<string, string>;
}

export interface DokkaiPassage {
  id: string;
  kind: "short" | "medium" | "info" | "long" | string;
  title: string;
  text: string;
  en: string;
  audioUrl?: string;
  questions: DokkaiQuestion[];
}

export const DOKKAI_PAGE_SIZES = [10, 20, 50] as const;
export const DEFAULT_DOKKAI_LIMIT = 10;
export const DOKKAI_DONE_STORAGE_KEY = "kanjipaham-dokkai-done";
export const DOKKAI_LAST_LIST_SESSION_KEY = "kanjipaham-dokkai-last-list";

export const DOKKAI_KIND_LABELS: Record<string, { id: string; en: string; badge: string }> = {
  short: { id: "Pendek", en: "Short", badge: "bg-success/15 text-success" },
  medium: { id: "Sedang", en: "Medium", badge: "bg-secondary/15 text-secondary" },
  info: { id: "Info / Jadwal", en: "Notice / Info", badge: "bg-warning/15 text-warning" },
  long: { id: "Panjang", en: "Long", badge: "bg-primary/15 text-primary" },
};

export type DokkaiStatusFilter = "all" | "todo" | "done";

/** Build a readable URL slug containing both passage title and stable ID (e.g. `walking-into-a-station-rd004`). */
export function buildDokkaiSlug(id: string, title: string): string {
  const cleanId = id.trim();
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug ? `${slug}-${cleanId}` : encodeURIComponent(cleanId);
}

export interface DokkaiPaginatedResult {
  passages: DokkaiPassage[];
  kanjiMap: Record<string, KanjiReferenceItem>;
  total: number;
  totalAll: number;
  page: number;
  limit: number;
  totalPages: number;
  kindCounts: Record<string, number>;
}

export function normalizeDokkaiPage(raw: string | number | null | undefined): number {
  const n = typeof raw === "number" ? raw : parseInt(raw ?? "", 10);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

export function normalizeDokkaiLimit(raw: string | number | null | undefined): number {
  const n = typeof raw === "number" ? raw : parseInt(raw ?? "", 10);
  return (DOKKAI_PAGE_SIZES as readonly number[]).includes(n) ? n : DEFAULT_DOKKAI_LIMIT;
}

export function normalizeDokkaiStatus(raw: string | null | undefined): DokkaiStatusFilter {
  return raw === "todo" || raw === "done" ? raw : "all";
}

export interface VocabExamUsageWrongDetail {
  why: string;
  fix?: string;
  fixEn?: string;
}

export type VocabExamWrongMap = Record<string, string | VocabExamUsageWrongDetail>;

export interface VocabExamQuestion {
  targetWord: string;
  mode: "para" | "usage";
  prompt: string;
  options: string[];
  optsEn: string[];
  answer: number;
  why?: string;
  en?: string;
  audioUrl?: string;
  wrong?: VocabExamWrongMap;
}

// ── Kana ──────────────────────────────────────────────────────────────────────

export type KanaType = "hiragana" | "katakana";

export interface KanaEntry {
  character: string;
  romaji: string;
  type: KanaType;
  svgFile: string;
}
