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
  type DokkaiListItem,
  type DokkaiPaginatedResult,
  type DokkaiPassage,
  type DokkaiStatusFilter,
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

function toSnippet(text: string): string {
  return text.replace(/\s+/g, " ").slice(0, 80);
}

/**
 * Load lightweight Dokkai list items (no full text, no questions, no kanjiMap).
 */
export const getDokkaiListIndex = unstable_cache(
  async (): Promise<DokkaiListItem[]> => {
    try {
      const rows = await prisma.dokkaiPassage.findMany({
        select: {
          id: true,
          kind: true,
          title: true,
          title_id: true,
          text: true,
          audioUrl: true,
          createdAt: true,
          _count: { select: { questions: true } },
        },
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      });

      if (rows.length > 0) {
        return rows.map((p) => ({
          id: p.id,
          kind: p.kind,
          title: p.title,
          ...(p.title_id ? { title_id: p.title_id } : {}),
          snippet: toSnippet(p.text),
          questionCount: p._count.questions,
          ...(p.audioUrl ? { audioUrl: p.audioUrl } : {}),
          createdAt: p.createdAt.toISOString(),
        }));
      }
    } catch (error) {
      console.warn("[exercises.ts] Database query failed for Dokkai list, falling back to JSON.", error);
    }

    const data = await import("@/data/exercises/dokkai.json");
    const passages = data.default as unknown as DokkaiPassage[];
    return passages
      .map((p) => ({
        id: p.id,
        kind: p.kind,
        title: p.title,
        ...(p.title_id ? { title_id: p.title_id } : {}),
        snippet: toSnippet(p.text),
        questionCount: p.questions.length,
        ...(p.audioUrl ? { audioUrl: p.audioUrl } : {}),
      }))
      .sort((a, b) => b.id.localeCompare(a.id));
  },
  ["dokkai-list-index-v2"],
  { tags: ["dokkai"], revalidate: 3600 }
);

/**
 * Fetch distinct completed Dokkai passage IDs for an authenticated user from QuizAttempt history.
 */
export async function getUserDoneDokkaiIds(userId?: string | null): Promise<string[]> {
  if (!userId) return [];
  try {
    const rows = await prisma.quizAttempt.findMany({
      where: { userId, source: "DOKKAI", refId: { not: null } },
      select: { refId: true },
      distinct: ["refId"],
    });
    return rows.map((r) => r.refId).filter((id): id is string => Boolean(id));
  } catch (error) {
    console.warn("[exercises.ts] Failed to load user done Dokkai IDs:", error);
    return [];
  }
}

/**
 * Lightweight slug index for resolving target passage ID and same-kind prev/next links.
 */
const getDokkaiSlugIndex = unstable_cache(
  async (): Promise<Array<{ id: string; kind: string; title: string }>> => {
    try {
      const rows = await prisma.dokkaiPassage.findMany({
        select: { id: true, kind: true, title: true },
        orderBy: { id: "asc" },
      });
      if (rows.length > 0) return rows;
    } catch {
      // fallback below
    }
    const data = await import("@/data/exercises/dokkai.json");
    return (data.default as unknown as DokkaiPassage[]).map((p) => ({
      id: p.id,
      kind: p.kind,
      title: p.title,
    }));
  },
  ["dokkai-slug-index"],
  { tags: ["dokkai"], revalidate: 3600 }
);

const getDokkaiPassageById = unstable_cache(
  async (id: string): Promise<DokkaiPassage | null> => {
    try {
      const p = await prisma.dokkaiPassage.findUnique({
        where: { id },
        include: { questions: { orderBy: { orderIdx: "asc" } } },
      });
      if (p) {
        return {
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
        };
      }
    } catch (error) {
      console.warn(`[exercises.ts] Database query failed for Dokkai passage ${id}, falling back to JSON.`, error);
    }

    const data = await import("@/data/exercises/dokkai.json");
    const passages = data.default as unknown as DokkaiPassage[];
    return passages.find((p) => p.id === id) ?? null;
  },
  ["dokkai-passage-by-id"],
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

/**
 * Filter and paginate lightweight Dokkai list items without loading questions or Kanji references.
 */
export async function queryDokkaiPassages(
  options: DokkaiQueryOptions
): Promise<DokkaiPaginatedResult> {
  const allItems = await getDokkaiListIndex();
  const kind = (options.kind ?? "all").trim() || "all";
  const q = (options.q ?? "").trim().toLowerCase();
  const status = options.status ?? "all";
  const doneSet = new Set(options.doneIds ?? []);
  const limit = normalizeDokkaiLimit(options.limit);

  const baseMatching = allItems.filter((p) => {
    const isDone = doneSet.has(p.id);
    if (status === "done" && !isDone) return false;
    if (status === "todo" && isDone) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      (p.title_id?.toLowerCase().includes(q) ?? false) ||
      p.snippet.toLowerCase().includes(q) ||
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

  // Show unfinished passages first (createdAt DESC), then completed ones at the end (createdAt DESC).
  // When all (or none) are completed, naturally sorts by createdAt DESC.
  const sorted = [...filtered].sort((a, b) => {
    if (status === "all") {
      const aDone = doneSet.has(a.id) ? 1 : 0;
      const bDone = doneSet.has(b.id) ? 1 : 0;
      if (aDone !== bDone) return aDone - bDone;
    }
    const tA = a.createdAt ? Date.parse(a.createdAt) : 0;
    const tB = b.createdAt ? Date.parse(b.createdAt) : 0;
    if (tA !== tB) return tB - tA;
    return b.id.localeCompare(a.id);
  });

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(normalizeDokkaiPage(options.page), totalPages);
  const start = (page - 1) * limit;
  const passages = sorted.slice(start, start + limit);

  return {
    passages,
    doneIds: Array.from(doneSet),
    total,
    totalAll: allItems.length,
    page,
    limit,
    totalPages,
    kindCounts,
  };
}

/**
 * Look up a single Dokkai passage by slug/id and resolve same-kind prev/next links.
 * Kanji Reference is lazy-fetched on button click via /api/kanji/reference.
 */
export async function getDokkaiPassageBySlug(rawSlug: string): Promise<{
  passage: DokkaiPassage;
  prevPassage: { slug: string; title: string } | null;
  nextPassage: { slug: string; title: string } | null;
} | null> {
  const decoded = decodeURIComponent(rawSlug).trim();
  if (!decoded) return null;

  const indexList = await getDokkaiSlugIndex();
  const targetMeta = indexList.find(
    (p) =>
      p.id === decoded ||
      buildDokkaiSlug(p.id, p.title) === decoded ||
      decoded.endsWith(`-${p.id}`)
  );
  if (!targetMeta) return null;

  const passage = await getDokkaiPassageById(targetMeta.id);
  if (!passage) return null;

  const sameKind = indexList.filter((p) => p.kind === passage.kind);
  const kindIdx = sameKind.findIndex((p) => p.id === passage.id);
  const prev = kindIdx > 0 ? sameKind[kindIdx - 1] : null;
  const next = kindIdx >= 0 && kindIdx + 1 < sameKind.length ? sameKind[kindIdx + 1] : null;

  return {
    passage,
    prevPassage: prev
      ? { slug: buildDokkaiSlug(prev.id, prev.title), title: prev.title }
      : null,
    nextPassage: next
      ? { slug: buildDokkaiSlug(next.id, next.title), title: next.title }
      : null,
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
