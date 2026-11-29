/**
 * src/lib/exercises.ts
 *
 * Hybrid DB-first / JSON-fallback loaders for Dokkai reading passages
 * and contextual JLPT vocabulary exam questions.
 */

import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import {
  buildDokkaiSlug,
  normalizeDokkaiLimit,
  normalizeDokkaiPage,
  normalizeDokkaiStatus,
  DOKKAI_PAGE_SIZES,
  DEFAULT_DOKKAI_LIMIT,
  type DokkaiPaginatedResult,
  type DokkaiPassage,
  type DokkaiStatusFilter,
  type KanjiReferenceItem,
  type VocabExamQuestion,
  type VocabExamWrongMap,
} from "@/lib/types";
import type { Prisma } from "@prisma/client";

export {
  buildDokkaiSlug,
  DOKKAI_PAGE_SIZES,
  DEFAULT_DOKKAI_LIMIT,
  normalizeDokkaiPage,
  normalizeDokkaiLimit,
  normalizeDokkaiStatus,
};
export type { DokkaiPaginatedResult, DokkaiStatusFilter };

function parseStringRecord(value: Prisma.JsonValue | null | undefined): Record<string, string> | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return undefined;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(value)) {
    if (typeof v === "string") out[k] = v;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

function parseVocabWrongMap(value: Prisma.JsonValue | null | undefined): VocabExamWrongMap | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return undefined;
  const out: VocabExamWrongMap = {};
  for (const [k, v] of Object.entries(value)) {
    if (typeof v === "string") {
      out[k] = v;
    } else if (typeof v === "object" && v !== null && !Array.isArray(v)) {
      const rec = v as Record<string, unknown>;
      if (typeof rec.why === "string") {
        out[k] = {
          why: rec.why,
          ...(typeof rec.fix === "string" ? { fix: rec.fix } : {}),
          ...(typeof rec.fixEn === "string" ? { fixEn: rec.fixEn } : {}),
          ...(typeof rec.fixId === "string" ? { fixId: rec.fixId } : {}),
        };
      }
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

async function loadDokkaiPassagesUncached(): Promise<DokkaiPassage[]> {
  try {
    const rows = await prisma.dokkaiPassage.findMany({
      include: { questions: { orderBy: { orderIdx: "asc" } } },
      orderBy: { id: "asc" },
    });

    if (rows.length > 0) {
      return rows.map((p) => ({
        id: p.id,
        kind: p.kind,
        title: p.title,
        ...(p.title_id ? { title_id: p.title_id } : {}),
        text: p.text,
        en: p.en,
        ...(p.translation_id ? { translation_id: p.translation_id } : {}),
        ...(p.audioUrl ? { audioUrl: p.audioUrl } : {}),
        questions: p.questions.map((q) => ({
          orderIdx: q.orderIdx,
          prompt: q.prompt,
          options: q.options,
          optsEn: q.optsEn,
          ...(q.opts_id.length > 0 ? { opts_id: q.opts_id } : {}),
          answer: q.answer,
          ...(q.why ? { why: q.why } : {}),
          ...(q.why_id ? { why_id: q.why_id } : {}),
          ...(parseStringRecord(q.wrong) ? { wrong: parseStringRecord(q.wrong) } : {}),
          ...(parseStringRecord(q.wrong_id) ? { wrong_id: parseStringRecord(q.wrong_id) } : {}),
        })),
      }));
    }
  } catch (error) {
    console.warn("[exercises.ts] Database query failed for Dokkai passages, falling back to JSON.", error);
  }

  const data = await import("@/data/exercises/dokkai.json");
  return data.default as unknown as DokkaiPassage[];
}

// ponytail: caches full passage list (~263KB) in Next Data Cache; switch to SQL skip/take if passage count exceeds ~1,000
export const getDokkaiPassages = unstable_cache(
  loadDokkaiPassagesUncached,
  ["dokkai-passages-all"],
  { tags: ["dokkai"], revalidate: 3600 }
);

export interface DokkaiQueryOptions {
  page?: number;
  limit?: number;
  kind?: string;
  q?: string;
  status?: DokkaiStatusFilter;
  doneIds?: string[];
}

const KANJI_CHAR_REGEX = /[\u4e00-\u9faf\u3400-\u4dbf]/g;

/**
 * Filter a full kanji reference map down to only characters appearing in the given passages.
 */
export function pickKanjiMapForPassages(
  passages: DokkaiPassage[],
  allKanjiMap: Record<string, KanjiReferenceItem>
): Record<string, KanjiReferenceItem> {
  const sliced: Record<string, KanjiReferenceItem> = {};
  for (const p of passages) {
    const texts = [p.text, ...p.questions.flatMap((q) => [q.prompt, ...q.options])];
    for (const chunk of texts) {
      for (const match of chunk.matchAll(KANJI_CHAR_REGEX)) {
        const ch = match[0];
        if (!sliced[ch] && allKanjiMap[ch]) {
          sliced[ch] = allKanjiMap[ch];
        }
      }
    }
  }
  return sliced;
}

/**
 * Filter and paginate Dokkai passages from cached data, returning only the active page
 * and the kanji reference entries needed for those passages.
 */
export async function queryDokkaiPassages(
  options: DokkaiQueryOptions,
  allKanjiMap: Record<string, KanjiReferenceItem>
): Promise<DokkaiPaginatedResult> {
  const allPassages = await getDokkaiPassages();
  const kind = (options.kind ?? "all").trim() || "all";
  const q = (options.q ?? "").trim().toLowerCase();
  const status = options.status ?? "all";
  const doneSet = new Set(options.doneIds ?? []);
  const limit = normalizeDokkaiLimit(options.limit);

  // Compute category counts over passages matching search + status (so kind chips stay accurate)
  const baseMatching = allPassages.filter((p) => {
    const isDone = doneSet.has(p.id);
    if (status === "done" && !isDone) return false;
    if (status === "todo" && isDone) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.text.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q)
    );
  });

  const kindCounts: Record<string, number> = {
    all: baseMatching.length,
    short: 0,
    medium: 0,
    info: 0,
    long: 0,
  };
  for (const p of baseMatching) {
    kindCounts[p.kind] = (kindCounts[p.kind] ?? 0) + 1;
  }

  const filtered =
    kind === "all" ? baseMatching : baseMatching.filter((p) => p.kind === kind);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(normalizeDokkaiPage(options.page), totalPages);
  const start = (page - 1) * limit;
  const passages = filtered.slice(start, start + limit);

  return {
    passages,
    kanjiMap: pickKanjiMapForPassages(passages, allKanjiMap),
    total,
    totalAll: allPassages.length,
    page,
    limit,
    totalPages,
    kindCounts,
  };
}

/**
 * Look up a single Dokkai passage from cached passages by either full `judul-id` slug,
 * trailing `-${id}` slug suffix, or raw `id`, along with its next passage and kanji reference map.
 */
export async function getDokkaiPassageBySlug(
  rawSlug: string,
  allKanjiMap: Record<string, KanjiReferenceItem>
): Promise<{
  passage: DokkaiPassage;
  prevPassage: { slug: string; title: string } | null;
  nextPassage: { slug: string; title: string } | null;
  kanjiMap: Record<string, KanjiReferenceItem>;
} | null> {
  const decoded = decodeURIComponent(rawSlug).trim();
  if (!decoded) return null;

  const allPassages = await getDokkaiPassages();
  const idx = allPassages.findIndex(
    (p) =>
      p.id === decoded ||
      buildDokkaiSlug(p.id, p.title) === decoded ||
      decoded.endsWith(`-${p.id}`)
  );
  if (idx === -1) return null;

  const passage = allPassages[idx];
  const sameKindPassages = allPassages.filter((p) => p.kind === passage.kind);
  const kindIdx = sameKindPassages.findIndex((p) => p.id === passage.id);
  const prev = kindIdx > 0 ? sameKindPassages[kindIdx - 1] : null;
  const next = kindIdx >= 0 && kindIdx + 1 < sameKindPassages.length ? sameKindPassages[kindIdx + 1] : null;

  return {
    passage,
    prevPassage: prev
      ? { slug: buildDokkaiSlug(prev.id, prev.title), title: prev.title }
      : null,
    nextPassage: next
      ? { slug: buildDokkaiSlug(next.id, next.title), title: next.title }
      : null,
    kanjiMap: pickKanjiMapForPassages([passage], allKanjiMap),
  };
}

async function loadVocabExamQuestionsUncached(): Promise<VocabExamQuestion[]> {
  try {
    const rows = await prisma.vocabExamQuestion.findMany({
      orderBy: [{ targetWord: "asc" }, { mode: "asc" }],
    });

    if (rows.length > 0) {
      return rows.map((row) => ({
        targetWord: row.targetWord,
        mode: row.mode === "usage" ? "usage" : "para",
        prompt: row.prompt,
        options: row.options,
        optsEn: row.optsEn,
        ...(row.opts_id.length > 0 ? { opts_id: row.opts_id } : {}),
        answer: row.answer,
        ...(row.why ? { why: row.why } : {}),
        ...(row.why_id ? { why_id: row.why_id } : {}),
        ...(row.en ? { en: row.en } : {}),
        ...(row.translation_id ? { translation_id: row.translation_id } : {}),
        ...(row.audioUrl ? { audioUrl: row.audioUrl } : {}),
        ...(parseVocabWrongMap(row.wrong) ? { wrong: parseVocabWrongMap(row.wrong) } : {}),
        ...(parseVocabWrongMap(row.wrong_id) ? { wrong_id: parseVocabWrongMap(row.wrong_id) } : {}),
      }));
    }
  } catch (error) {
    console.warn("[exercises.ts] Database query failed for VocabExam questions, falling back to JSON.", error);
  }

  const data = await import("@/data/exercises/vocab-exam.json");
  return data.default as unknown as VocabExamQuestion[];
}

export const getVocabExamQuestions = unstable_cache(
  loadVocabExamQuestionsUncached,
  ["vocab-exam-all"],
  { tags: ["vocab-exam"], revalidate: 3600 }
);

export const getVocabExamCounts = unstable_cache(
  async (): Promise<{ all: number; para: number; usage: number }> => {
    try {
      const grouped = await prisma.vocabExamQuestion.groupBy({
        by: ["mode"],
        _count: { _all: true },
      });
      if (grouped.length > 0) {
        let para = 0;
        let usage = 0;
        for (const g of grouped) {
          if (g.mode === "usage") usage += g._count._all;
          else para += g._count._all;
        }
        return { all: para + usage, para, usage };
      }
    } catch (error) {
      console.warn("[exercises.ts] Database groupBy failed for VocabExam counts, falling back to JSON.", error);
    }

    const all = await loadVocabExamQuestionsUncached();
    return {
      all: all.length,
      para: all.filter((q) => q.mode === "para").length,
      usage: all.filter((q) => q.mode === "usage").length,
    };
  },
  ["vocab-exam-counts"],
  { tags: ["vocab-exam"], revalidate: 3600 }
);
