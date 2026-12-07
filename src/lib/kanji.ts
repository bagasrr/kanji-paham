/**
 * src/lib/kanji.ts
 *
 * Utilities for working with kanji, level, and sub-level data in the app.
 * - SVG filename conversion (for KanjiVG stroke animations)
 * - Lean cached queries for grids, detail cards, lazy-loaded vocab examples, and references
 */

import { unstable_cache } from "next/cache";
import type {
  KanjiEntry,
  KanjiGridItem,
  KanjiReferenceItem,
  KanjiSoundHook,
  LevelItem,
  SubLevelItem,
  VocabExample,
  VocabExtrasPayload,
} from "@/lib/types";
import type { KanjiCsvRecord } from "@/lib/kanji-csv";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getSubLevelTitle } from "@/lib/categories";

// ── SVG ──────────────────────────────────────────────────────────────────────

/**
 * Convert a kanji character to its KanjiVG SVG filename.
 */
export function kanjiToSvgFilename(char: string): string {
  const codePoint = char.codePointAt(0);
  if (codePoint === undefined) {
    throw new Error(`kanjiToSvgFilename: invalid character "${char}"`);
  }
  return codePoint.toString(16).padStart(5, "0") + ".svg";
}

/**
 * Returns the public URL path for a kanji's SVG stroke-order file.
 */
export function kanjiSvgPath(char: string): string {
  return `/svg/kanji/${kanjiToSvgFilename(char)}`;
}

// ── Static Level Defaults (fallback when DB is empty/unavailable) ────────────

export const DEFAULT_LEVELS: readonly LevelItem[] = [
  { id: 5, label: "N5", title: "Beginner", title_id: "Pemula", description: "Start your Kanji journey", description_id: "Mulai perjalanan Kanji-mu", sortOrder: 1, kanjiCount: 79 },
  { id: 4, label: "N4", title: "Elementary", title_id: "Dasar", description: "Essential everyday Kanji", description_id: "Kanji sehari-hari yang penting", sortOrder: 2, kanjiCount: 166 },
  { id: 3, label: "N3", title: "Intermediate", title_id: "Menengah", description: "General texts & simple news", description_id: "Teks umum & berita sederhana", sortOrder: 3, kanjiCount: 367 },
  { id: 2, label: "N2", title: "Upper-Intermediate", title_id: "Lanjutan", description: "Almost all reading contexts", description_id: "Hampir semua konteks bacaan", sortOrder: 4, kanjiCount: 367 },
  { id: 1, label: "N1", title: "Advanced", title_id: "Mahir", description: "Master Kanji at native level", description_id: "Menguasai Kanji selevel penutur asli", sortOrder: 5, kanjiCount: 1232 },
];

// ── Parsers & Mappers ────────────────────────────────────────────────────────

function parseSoundHooks(value: Prisma.JsonValue | null | undefined): KanjiSoundHook[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const hooks: KanjiSoundHook[] = [];
  for (const item of value) {
    if (typeof item === "object" && item !== null && !Array.isArray(item)) {
      const rec = item as Record<string, unknown>;
      if (typeof rec.r === "string" && typeof rec.hook === "string") {
        hooks.push({
          r: rec.r,
          hook: rec.hook,
          ...(typeof rec.hook_id === "string" && rec.hook_id ? { hook_id: rec.hook_id } : {}),
          ...(typeof rec.emoji === "string" ? { emoji: rec.emoji } : {}),
        });
      }
    }
  }
  return hooks.length > 0 ? hooks : undefined;
}

export function parseVocabExamples(value: Prisma.JsonValue | null | undefined): VocabExample[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const examples: VocabExample[] = [];
  for (const item of value) {
    if (typeof item === "object" && item !== null && !Array.isArray(item)) {
      const rec = item as Record<string, unknown>;
      if (typeof rec.ja === "string" && typeof rec.en === "string") {
        examples.push({
          ja: rec.ja,
          en: rec.en,
          ...(typeof rec.id === "string" && rec.id ? { id: rec.id } : {}),
          ...(typeof rec.furigana === "string" ? { furigana: rec.furigana } : {}),
          ...(typeof rec.tatoebaId === "number" ? { tatoebaId: rec.tatoebaId } : {}),
          ...(typeof rec.audioUrl === "string" && rec.audioUrl ? { audioUrl: rec.audioUrl } : {}),
        });
      }
    }
  }
  return examples.length > 0 ? examples : undefined;
}

export type PrismaKanjiWithVocab = Prisma.KanjiGetPayload<{ include: { vocab: true } }>;

/** Map a Prisma Kanji+Vocab row into the CSV export/merge record shape. */
export function toKanjiCsvRecord(k: PrismaKanjiWithVocab): KanjiCsvRecord {
  return {
    character: k.character,
    jlpt: k.jlpt,
    subLevel: k.subLevel,
    strokes: k.strokes,
    grade: k.grade,
    freq: k.freq,
    keyword: k.keyword,
    keyword_id: k.keyword_id,
    mnemonic: k.mnemonic,
    mnemonic_id: k.mnemonic_id,
    meanings: k.meanings,
    meanings_id: k.meanings_id,
    readings_on: k.readings_on,
    readings_kun: k.readings_kun,
    components: k.components,
    radicals: k.radicals,
    soundHooks: parseSoundHooks(k.soundHooks) ?? [],
    vocab: k.vocab.map((v) => ({
      id: v.id,
      word: v.word,
      reading: v.reading,
      meanings: v.meanings,
      meanings_id: v.meanings_id,
      ...(v.mnemonic ? { mnemonic: v.mnemonic } : {}),
      ...(v.mnemonic_id ? { mnemonic_id: v.mnemonic_id } : {}),
      ...(v.audioUrl ? { audioUrl: v.audioUrl } : {}),
      examples: parseVocabExamples(v.examples),
    })),
  };
}

function mapPrismaKanjiToEntry(k: PrismaKanjiWithVocab): KanjiEntry {
  const soundHooks = parseSoundHooks(k.soundHooks);
  return {
    character: k.character,
    strokes: k.strokes,
    grade: k.grade,
    freq: k.freq,
    jlpt: k.jlpt,
    meanings: k.meanings,
    meanings_id: k.meanings_id,
    readings_on: k.readings_on,
    readings_kun: k.readings_kun,
    svgFile: k.svgFile,
    subLevel: k.subLevel,
    ...(k.keyword ? { keyword: k.keyword } : {}),
    ...(k.keyword_id ? { keyword_id: k.keyword_id } : {}),
    ...(k.mnemonic ? { mnemonic: k.mnemonic } : {}),
    ...(k.mnemonic_id ? { mnemonic_id: k.mnemonic_id } : {}),
    ...(k.components.length > 0 ? { components: k.components } : {}),
    ...(k.radicals.length > 0 ? { radicals: k.radicals } : {}),
    ...(soundHooks ? { soundHooks } : {}),
    vocab: k.vocab.map((v) => {
      const examples = parseVocabExamples(v.examples);
      return {
        id: v.id,
        word: v.word,
        reading: v.reading,
        meanings: v.meanings,
        meanings_id: v.meanings_id,
        ...(v.mnemonic ? { mnemonic: v.mnemonic } : {}),
        ...(v.mnemonic_id ? { mnemonic_id: v.mnemonic_id } : {}),
        ...(v.audioUrl ? { audioUrl: v.audioUrl } : {}),
        ...(examples ? { examples } : {}),
      };
    }),
  };
}

async function loadKanjiJsonByLevel(level: 1 | 2 | 3 | 4 | 5): Promise<KanjiEntry[]> {
  const data = await import(`@/data/kanji/n${level}.json`);
  return data.default as KanjiEntry[];
}

// ── Level & SubLevel Helpers ─────────────────────────────────────────────────

/**
 * Ensure matching Level and SubLevel rows exist and return synced relational IDs + legacy values.
 */
export async function resolveLevelAndSubLevel(params: {
  levelId?: number;
  subLevelId?: number;
  jlpt?: number;
  subLevel?: number;
}): Promise<{ levelId: number; subLevelId: number; jlpt: number; subLevel: number }> {
  if (params.subLevelId && Number.isInteger(params.subLevelId) && params.subLevelId > 0) {
    const foundSub = await prisma.subLevel.findUnique({
      where: { id: params.subLevelId },
      select: { id: true, levelId: true, number: true },
    });
    if (foundSub) {
      return {
        levelId: foundSub.levelId,
        subLevelId: foundSub.id,
        jlpt: foundSub.levelId,
        subLevel: foundSub.number,
      };
    }
  }

  const rawLevel = params.levelId ?? params.jlpt ?? 5;
  const levelId = Math.min(5, Math.max(1, Math.trunc(rawLevel) || 5));
  const subNum = Math.max(1, Math.trunc(params.subLevel ?? 1) || 1);

  const fallbackMeta = DEFAULT_LEVELS.find((l) => l.id === levelId) ?? DEFAULT_LEVELS[0];
  await prisma.level.upsert({
    where: { id: levelId },
    update: {},
    create: {
      id: levelId,
      label: fallbackMeta.label,
      title: fallbackMeta.title,
      title_id: fallbackMeta.title_id ?? null,
      description: fallbackMeta.description ?? null,
      description_id: fallbackMeta.description_id ?? null,
      sortOrder: fallbackMeta.sortOrder,
    },
  });

  const subRow = await prisma.subLevel.upsert({
    where: { levelId_number: { levelId, number: subNum } },
    update: {},
    create: {
      levelId,
      number: subNum,
      title: `Part ${subNum}`,
      title_id: getSubLevelTitle(levelId, subNum),
      sortOrder: subNum,
    },
    select: { id: true, levelId: true, number: true },
  });

  return {
    levelId: subRow.levelId,
    subLevelId: subRow.id,
    jlpt: subRow.levelId,
    subLevel: subRow.number,
  };
}

/**
 * Load all JLPT Levels ordered by sortOrder (cached).
 */
export const getLevels = unstable_cache(
  async (): Promise<LevelItem[]> => {
    try {
      const rows = await prisma.level.findMany({
        orderBy: [{ sortOrder: "asc" }, { id: "desc" }],
        include: { _count: { select: { kanjis: true, subLevels: true } } },
      });
      if (rows.length > 0) {
        return rows.map((r) => ({
          id: r.id,
          label: r.label,
          title: r.title,
          ...(r.title_id ? { title_id: r.title_id } : {}),
          ...(r.description ? { description: r.description } : {}),
          ...(r.description_id ? { description_id: r.description_id } : {}),
          sortOrder: r.sortOrder,
          kanjiCount: r._count.kanjis,
          subLevelCount: r._count.subLevels,
        }));
      }
    } catch (error) {
      console.warn("[kanji.ts] Database query failed for getLevels, falling back to defaults.", error);
    }
    return [...DEFAULT_LEVELS];
  },
  ["levels-all"],
  { tags: ["kanji", "levels"], revalidate: 3600 }
);

/**
 * Load a single Level and its SubLevels directly from the SubLevel table (cached, zero Kanji/Vocab scan).
 */
export const getSubLevelsForLevel = unstable_cache(
  async (
    levelId: number
  ): Promise<{ level: LevelItem | null; subLevels: SubLevelItem[] }> => {
    try {
      const [levelRow, subRows] = await Promise.all([
        prisma.level.findUnique({ where: { id: levelId } }),
        prisma.subLevel.findMany({
          where: { levelId },
          orderBy: [{ sortOrder: "asc" }, { number: "asc" }],
          include: { _count: { select: { kanjis: true } } },
        }),
      ]);

      if (subRows.length > 0 || levelRow) {
        const fallbackLvl = DEFAULT_LEVELS.find((l) => l.id === levelId) ?? null;
        return {
          level: levelRow
            ? {
                id: levelRow.id,
                label: levelRow.label,
                title: levelRow.title,
                ...(levelRow.title_id ? { title_id: levelRow.title_id } : {}),
                ...(levelRow.description ? { description: levelRow.description } : {}),
                ...(levelRow.description_id ? { description_id: levelRow.description_id } : {}),
                sortOrder: levelRow.sortOrder,
              }
            : fallbackLvl,
          subLevels: subRows.map((s) => ({
            id: s.id,
            levelId: s.levelId,
            number: s.number,
            title: s.title,
            ...(s.title_id ? { title_id: s.title_id } : {}),
            ...(s.description ? { description: s.description } : {}),
            ...(s.description_id ? { description_id: s.description_id } : {}),
            sortOrder: s.sortOrder,
            kanjiCount: s._count.kanjis,
          })),
        };
      }
    } catch (error) {
      console.warn(`[kanji.ts] Database query failed for getSubLevelsForLevel(${levelId}), falling back to JSON.`, error);
    }

    const lvl = levelId as 1 | 2 | 3 | 4 | 5;
    const all = await loadKanjiJsonByLevel(lvl);
    const numbers = [...new Set(all.map((k) => k.subLevel))].sort((a, b) => a - b);
    return {
      level: DEFAULT_LEVELS.find((l) => l.id === levelId) ?? null,
      subLevels: numbers.map((n) => ({
        id: n,
        levelId,
        number: n,
        title: `Part ${n}`,
        title_id: getSubLevelTitle(levelId, n),
        sortOrder: n,
      })),
    };
  },
  ["sublevels-for-level"],
  { tags: ["kanji", "levels"], revalidate: 3600 }
);

/**
 * Get all unique subLevel numbers for a JLPT level (cached).
 */
export const getSubLevels = unstable_cache(
  async (level: 1 | 2 | 3 | 4 | 5): Promise<number[]> => {
    const { subLevels } = await getSubLevelsForLevel(level);
    return subLevels.map((s) => s.number);
  },
  ["kanji-sublevels"],
  { tags: ["kanji", "levels"], revalidate: 3600 }
);

/**
 * Load metadata for a single SubLevel (used for page headers & back links).
 */
export const getSubLevelMeta = unstable_cache(
  async (levelId: number, subLevelNumber: number): Promise<SubLevelItem | null> => {
    try {
      const s = await prisma.subLevel.findUnique({
        where: { levelId_number: { levelId, number: subLevelNumber } },
      });
      if (s) {
        return {
          id: s.id,
          levelId: s.levelId,
          number: s.number,
          title: s.title,
          ...(s.title_id ? { title_id: s.title_id } : {}),
          ...(s.description ? { description: s.description } : {}),
          ...(s.description_id ? { description_id: s.description_id } : {}),
          sortOrder: s.sortOrder,
        };
      }
    } catch {
      // fallback below
    }
    return {
      id: subLevelNumber,
      levelId,
      number: subLevelNumber,
      title: `Part ${subLevelNumber}`,
      title_id: getSubLevelTitle(levelId, subLevelNumber),
      sortOrder: subLevelNumber,
    };
  },
  ["sublevel-meta"],
  { tags: ["kanji", "levels"], revalidate: 3600 }
);

// ── Lean Kanji Grid & Detail Loaders ─────────────────────────────────────────

const KANJI_GRID_SELECT = {
  character: true,
  strokes: true,
  jlpt: true,
  subLevel: true,
  levelId: true,
  subLevelId: true,
  freq: true,
  meanings: true,
  meanings_id: true,
  readings_on: true,
  readings_kun: true,
} as const;

/**
 * Load lightweight Kanji entries for sub-level grid and quiz without joining Vocab/examples.
 */
export const getKanjiGridBySubLevel = unstable_cache(
  async (level: 1 | 2 | 3 | 4 | 5, subLevel: number): Promise<KanjiGridItem[]> => {
    try {
      const rows = await prisma.kanji.findMany({
        where: { levelId: level, subLevel },
        select: KANJI_GRID_SELECT,
        orderBy: [{ freq: "asc" }, { character: "asc" }],
      });
      if (rows.length > 0) return rows;
    } catch (error) {
      console.warn(`[kanji.ts] Database query failed for grid level ${level} subLevel ${subLevel}, falling back to JSON.`, error);
    }

    const all = await loadKanjiJsonByLevel(level);
    return all
      .filter((k) => k.subLevel === subLevel)
      .map((k) => ({
        character: k.character,
        strokes: k.strokes,
        jlpt: k.jlpt,
        subLevel: k.subLevel,
        freq: k.freq,
        meanings: k.meanings,
        meanings_id: k.meanings_id,
        readings_on: k.readings_on,
        readings_kun: k.readings_kun,
      }));
  },
  ["kanji-grid-by-sublevel"],
  { tags: ["kanji", "levels"], revalidate: 3600 }
);

/**
 * Load ordered kanji characters in a sub-level for prev/next navigation (ultra-lean).
 */
export const getKanjiNavInSubLevel = unstable_cache(
  async (level: 1 | 2 | 3 | 4 | 5, subLevel: number): Promise<string[]> => {
    try {
      const rows = await prisma.kanji.findMany({
        where: { levelId: level, subLevel },
        select: { character: true },
        orderBy: [{ freq: "asc" }, { character: "asc" }],
      });
      if (rows.length > 0) return rows.map((r) => r.character);
    } catch {
      // fallback below
    }
    const all = await loadKanjiJsonByLevel(level);
    return all.filter((k) => k.subLevel === subLevel).map((k) => k.character);
  },
  ["kanji-nav-by-sublevel"],
  { tags: ["kanji", "levels"], revalidate: 3600 }
);

interface LightVocabSqlRow {
  id: string;
  word: string;
  reading: string;
  meanings: string[];
  meanings_id: string[];
  audioUrl: string | null;
  hasTip: boolean;
  exampleCount: number;
}

/**
 * Load a single Kanji entry for KanjiCard WITHOUT heavy Vocab.examples JSON or Vocab.mnemonic.
 * Examples & tips are lazy-fetched via GET /api/kanji/[character]/examples on accordion click.
 */
export const getKanjiDetailLight = unstable_cache(
  async (character: string): Promise<KanjiEntry | null> => {
    try {
      const k = await prisma.kanji.findUnique({
        where: { character },
      });
      if (k) {
        const vocabRows = await prisma.$queryRaw<LightVocabSqlRow[]>`
          SELECT
            "id",
            "word",
            "reading",
            "meanings",
            "meanings_id",
            "audioUrl",
            ("mnemonic" IS NOT NULL OR "mnemonic_id" IS NOT NULL) AS "hasTip",
            COALESCE(
              CASE
                WHEN "examples" IS NOT NULL AND jsonb_typeof("examples"::jsonb) = 'array'
                THEN jsonb_array_length("examples"::jsonb)
                ELSE 0
              END,
              0
            )::int AS "exampleCount"
          FROM "Vocab"
          WHERE "kanjiChar" = ${character}
          ORDER BY "id" ASC
        `;
        const soundHooks = parseSoundHooks(k.soundHooks);
        return {
          character: k.character,
          strokes: k.strokes,
          grade: k.grade,
          freq: k.freq,
          jlpt: k.jlpt,
          meanings: k.meanings,
          meanings_id: k.meanings_id,
          readings_on: k.readings_on,
          readings_kun: k.readings_kun,
          svgFile: k.svgFile,
          subLevel: k.subLevel,
          ...(k.keyword ? { keyword: k.keyword } : {}),
          ...(k.keyword_id ? { keyword_id: k.keyword_id } : {}),
          ...(k.mnemonic ? { mnemonic: k.mnemonic } : {}),
          ...(k.mnemonic_id ? { mnemonic_id: k.mnemonic_id } : {}),
          ...(k.components.length > 0 ? { components: k.components } : {}),
          ...(k.radicals.length > 0 ? { radicals: k.radicals } : {}),
          ...(soundHooks ? { soundHooks } : {}),
          vocab: vocabRows.map((v) => ({
            id: v.id,
            word: v.word,
            reading: v.reading,
            meanings: v.meanings,
            meanings_id: v.meanings_id,
            ...(v.audioUrl ? { audioUrl: v.audioUrl } : {}),
            hasExtras: Boolean(v.hasTip || v.exampleCount > 0),
            exampleCount: v.exampleCount,
          })),
        };
      }
    } catch (error) {
      console.warn(`[kanji.ts] Database query failed for getKanjiDetailLight(${character}), falling back to JSON.`, error);
    }

    for (const lvl of [5, 4, 3, 2, 1] as const) {
      const list = await loadKanjiJsonByLevel(lvl);
      const hit = list.find((item) => item.character === character);
      if (hit) return hit;
    }
    return null;
  },
  ["kanji-detail-light"],
  { tags: ["kanji", "levels"], revalidate: 3600 }
);

/**
 * Lazy-load Vocab examples & mnemonic for a Kanji (optionally filtered to a single vocabId).
 */
export async function getKanjiVocabExtras(
  character: string,
  vocabId?: string
): Promise<Record<string, VocabExtrasPayload>> {
  const rows = await prisma.vocab.findMany({
    where: {
      kanjiChar: character,
      ...(vocabId ? { id: vocabId } : {}),
    },
    select: {
      id: true,
      mnemonic: true,
      mnemonic_id: true,
      examples: true,
    },
    orderBy: { id: "asc" },
  });

  const out: Record<string, VocabExtrasPayload> = {};
  for (const row of rows) {
    const examples = parseVocabExamples(row.examples);
    out[row.id] = {
      id: row.id,
      ...(row.mnemonic ? { mnemonic: row.mnemonic } : {}),
      ...(row.mnemonic_id ? { mnemonic_id: row.mnemonic_id } : {}),
      ...(examples ? { examples } : {}),
    };
  }
  return out;
}

// ── Full Loaders (kept for Admin CSV / API compatibility) ────────────────────

/**
 * Load kanji entries for any JLPT level (1–5) with Database fallback strategy (cached).
 */
export const getKanjiByLevel = unstable_cache(
  async (level: 1 | 2 | 3 | 4 | 5): Promise<KanjiEntry[]> => {
    try {
      const dbKanjis = await prisma.kanji.findMany({
        where: { jlpt: level },
        include: { vocab: true },
        orderBy: { freq: "asc" },
      });

      if (dbKanjis.length > 0) {
        return dbKanjis.map(mapPrismaKanjiToEntry);
      }
    } catch (error) {
      console.warn(`[kanji.ts] Database query failed for level ${level}, falling back to JSON.`, error);
    }

    return loadKanjiJsonByLevel(level);
  },
  ["kanji-by-level"],
  { tags: ["kanji"], revalidate: 3600 }
);

/**
 * Get all kanji entries for a specific subLevel within a JLPT level (cached).
 */
export const getKanjiBySubLevel = unstable_cache(
  async (level: 1 | 2 | 3 | 4 | 5, subLevel: number): Promise<KanjiEntry[]> => {
    try {
      const dbKanjis = await prisma.kanji.findMany({
        where: { jlpt: level, subLevel },
        include: { vocab: true },
        orderBy: { freq: "asc" },
      });

      if (dbKanjis.length > 0) {
        return dbKanjis.map(mapPrismaKanjiToEntry);
      }
    } catch (error) {
      console.warn(`[kanji.ts] Database query failed for level ${level} subLevel ${subLevel}, falling back to JSON.`, error);
    }

    const all = await loadKanjiJsonByLevel(level);
    return all.filter((k) => k.subLevel === subLevel);
  },
  ["kanji-by-sublevel"],
  { tags: ["kanji"], revalidate: 3600 }
);

/**
 * Fetch lightweight kanji grid items by character list (used by radical groups, zero Vocab join).
 */
export async function getKanjiGridByCharacters(characters: string[]): Promise<KanjiGridItem[]> {
  if (characters.length === 0) return [];
  try {
    const dbKanjis = await prisma.kanji.findMany({
      where: { character: { in: characters } },
      select: KANJI_GRID_SELECT,
    });

    if (dbKanjis.length > 0) {
      const byChar = new Map<string, KanjiGridItem>(dbKanjis.map((k) => [k.character, k]));
      return characters.map((ch) => byChar.get(ch)).filter((k): k is KanjiGridItem => Boolean(k));
    }
  } catch (error) {
    console.warn("[kanji.ts] Database query failed for getKanjiGridByCharacters, falling back to JSON.", error);
  }

  const levels = await Promise.all(([5, 4, 3, 2, 1] as const).map(loadKanjiJsonByLevel));
  const byChar = new Map<string, KanjiGridItem>();
  for (const list of levels) {
    for (const k of list) {
      byChar.set(k.character, {
        character: k.character,
        strokes: k.strokes,
        jlpt: k.jlpt,
        subLevel: k.subLevel,
        freq: k.freq,
        meanings: k.meanings,
        meanings_id: k.meanings_id,
        readings_on: k.readings_on,
        readings_kun: k.readings_kun,
      });
    }
  }
  return characters.map((ch) => byChar.get(ch)).filter((k): k is KanjiGridItem => Boolean(k));
}

/**
 * Fetch lightweight kanji reference items only for the requested characters (used by lazy Dokkai Kanji Reference).
 */
export async function getKanjiReferenceByChars(
  characters: string[]
): Promise<Record<string, KanjiReferenceItem>> {
  const unique = Array.from(new Set(characters.map((c) => c.trim()).filter(Boolean))).slice(0, 150);
  const map: Record<string, KanjiReferenceItem> = {};
  if (unique.length === 0) return map;

  try {
    const rows = await prisma.kanji.findMany({
      where: { character: { in: unique } },
      select: {
        character: true,
        jlpt: true,
        subLevel: true,
        meanings: true,
        meanings_id: true,
        readings_on: true,
        readings_kun: true,
      },
    });
    if (rows.length > 0) {
      for (const k of rows) {
        map[k.character] = k;
      }
      return map;
    }
  } catch (error) {
    console.warn("[kanji.ts] Database query failed for getKanjiReferenceByChars, falling back to JSON.", error);
  }

  const wanted = new Set(unique);
  const levels = await Promise.all(([5, 4, 3, 2, 1] as const).map(loadKanjiJsonByLevel));
  for (const list of levels) {
    for (const k of list) {
      if (wanted.has(k.character)) {
        map[k.character] = {
          character: k.character,
          jlpt: k.jlpt,
          subLevel: k.subLevel,
          meanings: k.meanings,
          meanings_id: k.meanings_id,
          readings_on: k.readings_on,
          readings_kun: k.readings_kun,
        };
      }
    }
  }
  return map;
}
