/**
 * src/lib/radicals.ts
 *
 * Hybrid DB-first / JSON-fallback loaders for Japanese radicals and
 * lightweight radical-grouped Kanji circles.
 */

import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getKanjiGridByCharacters } from "@/lib/kanji";
import type { KanjiGridItem, RadicalEntry } from "@/lib/types";

export const getRadicals = unstable_cache(
  async (): Promise<RadicalEntry[]> => {
    try {
      const rows = await prisma.radical.findMany({
        orderBy: [{ strokeCount: "asc" }, { classicalNumber: "asc" }],
      });
      if (rows.length > 0) {
        return rows.map((r) => ({
          radical: r.radical,
          strokeCount: r.strokeCount,
          classicalNumber: r.classicalNumber,
          meanings: r.meanings,
          meanings_id: r.meanings_id,
          kanjiChars: r.kanjiChars,
        }));
      }
    } catch (error) {
      console.warn("[radicals.ts] Database query failed, falling back to JSON.", error);
    }

    const data = await import("@/data/kanji/radicals.json");
    return data.default as RadicalEntry[];
  },
  ["radicals-all"],
  { tags: ["radicals", "kanji"], revalidate: 3600 }
);

export const getKanjiCircleByRadical = unstable_cache(
  async (
    radicalChar: string
  ): Promise<{
    radical: RadicalEntry | null;
    kanjis: KanjiGridItem[];
  }> => {
    const radicals = await getRadicals();
    const radical = radicals.find((r) => r.radical === radicalChar) ?? null;
    if (!radical) return { radical: null, kanjis: [] };

    const kanjis = await getKanjiGridByCharacters(radical.kanjiChars);
    return { radical, kanjis };
  },
  ["radical-kanji-circle-lite"],
  { tags: ["radicals", "kanji"], revalidate: 3600 }
);
