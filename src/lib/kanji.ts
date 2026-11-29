/**
 * src/lib/kanji.ts
 *
 * Utilities for working with kanji data in the app.
 * - SVG filename conversion (for KanjiVG stroke animations)
 * - Data loading helpers for JSON assets
 */

import { unstable_cache } from "next/cache";
import type { KanjiEntry, KanjiReferenceItem, KanjiSoundHook, VocabExample } from "@/lib/types";
import type { KanjiCsvRecord } from "@/lib/kanji-csv";
import type { Prisma } from "@prisma/client";

// ── SVG ──────────────────────────────────────────────────────────────────────

/**
 * Convert a kanji character to its KanjiVG SVG filename.
 *
 * KanjiVG names files by the zero-padded 5-digit lowercase hex of the
 * Unicode code point.
 *
 * @example
 * kanjiToSvgFilename("日") // → "065e5.svg"
 * kanjiToSvgFilename("一") // → "04e00.svg"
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
 *
 * @example
 * kanjiSvgPath("日") // → "/svg/kanji/065e5.svg"
 */
export function kanjiSvgPath(char: string): string {
  return `/svg/kanji/${kanjiToSvgFilename(char)}`;
}

// ── Data loaders (server-side, called from Server Components / route handlers)

import { prisma } from '@/lib/prisma';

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

function parseVocabExamples(value: Prisma.JsonValue | null | undefined): VocabExample[] | undefined {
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

/**
 * Load kanji entries for any JLPT level (1–5) with Database fallback strategy (cached).
 */
export const getKanjiByLevel = unstable_cache(
  async (level: 1 | 2 | 3 | 4 | 5): Promise<KanjiEntry[]> => {
    try {
      const dbKanjis = await prisma.kanji.findMany({
        where: { jlpt: level },
        include: { vocab: true },
        orderBy: { freq: 'asc' },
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
 * Get all kanji entries for a specific subLevel within a JLPT level (direct filtered query, cached).
 *
 * @example
 * getKanjiBySubLevel(5, 1) // → first 10 N5 kanji
 */
export const getKanjiBySubLevel = unstable_cache(
  async (level: 1 | 2 | 3 | 4 | 5, subLevel: number): Promise<KanjiEntry[]> => {
    try {
      const dbKanjis = await prisma.kanji.findMany({
        where: { jlpt: level, subLevel },
        include: { vocab: true },
        orderBy: { freq: 'asc' },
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
 * Get all unique subLevel values for a JLPT level (lean distinct query, cached).
 */
export const getSubLevels = unstable_cache(
  async (level: 1 | 2 | 3 | 4 | 5): Promise<number[]> => {
    try {
      const rows = await prisma.kanji.findMany({
        where: { jlpt: level },
        select: { subLevel: true },
        distinct: ['subLevel'],
        orderBy: { subLevel: 'asc' },
      });

      if (rows.length > 0) {
        return rows.map((r) => r.subLevel);
      }
    } catch (error) {
      console.warn(`[kanji.ts] Database query failed for subLevels of level ${level}, falling back to JSON.`, error);
    }

    const all = await loadKanjiJsonByLevel(level);
    return [...new Set(all.map((k) => k.subLevel))].sort((a, b) => a - b);
  },
  ["kanji-sublevels"],
  { tags: ["kanji"], revalidate: 3600 }
);

/**
 * Fetch specific kanji entries by character list (used by radical groups).
 */
export async function getKanjisByCharacters(characters: string[]): Promise<KanjiEntry[]> {
  if (characters.length === 0) return [];
  try {
    const dbKanjis = await prisma.kanji.findMany({
      where: { character: { in: characters } },
      include: { vocab: true },
    });

    if (dbKanjis.length > 0) {
      const byChar = new Map(dbKanjis.map((k) => [k.character, mapPrismaKanjiToEntry(k)]));
      return characters.map((ch) => byChar.get(ch)).filter((k): k is KanjiEntry => Boolean(k));
    }
  } catch (error) {
    console.warn("[kanji.ts] Database query failed for getKanjisByCharacters, falling back to JSON.", error);
  }

  const levels = await Promise.all(([5, 4, 3, 2, 1] as const).map(loadKanjiJsonByLevel));
  const byChar = new Map<string, KanjiEntry>();
  for (const list of levels) {
    for (const k of list) byChar.set(k.character, k);
  }
  return characters.map((ch) => byChar.get(ch)).filter((k): k is KanjiEntry => Boolean(k));
}

async function loadKanjiReferenceMapUncached(): Promise<Record<string, KanjiReferenceItem>> {
  const map: Record<string, KanjiReferenceItem> = {};
  try {
    const rows = await prisma.kanji.findMany({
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
      return map;
    }
  } catch (error) {
    console.warn("[kanji.ts] Database query failed for kanji reference map, falling back to JSON.", error);
  }

  const levels = await Promise.all(
    ([5, 4, 3, 2, 1] as const).map(async (lvl) => {
      const data = await import(`@/data/kanji/n${lvl}.json`);
      return data.default as KanjiEntry[];
    })
  );
  for (const list of levels) {
    for (const k of list) {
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
  return map;
}

/**
 * Load lightweight lookup map of all N5–N1 kanji keyed by character
 * for cross-referencing inside Dokkai reading passages (cached with 'kanji' tag).
 */
export const getAllKanjiReferenceMap = unstable_cache(
  loadKanjiReferenceMapUncached,
  ["kanji-reference-map"],
  { tags: ["kanji"], revalidate: 3600 }
);
