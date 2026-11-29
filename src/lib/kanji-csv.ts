import type { KanjiSoundHook, KanjiVocab, VocabExample } from "@/lib/types";

export const KANJI_CSV_HEADERS = [
  "character",
  "jlpt",
  "subLevel",
  "strokes",
  "keyword",
  "keyword_id",
  "mnemonic",
  "mnemonic_id",
  "meanings",
  "meanings_id",
  "readings_on",
  "readings_kun",
  "components",
  "radicals",
  "vocabCount",
  "missingReadings",
  "soundHooksJson",
  "vocabJson",
] as const;

export interface KanjiCsvRecord {
  character: string;
  jlpt: number;
  subLevel: number;
  strokes: number;
  grade?: number | null;
  freq?: number | null;
  keyword: string | null;
  keyword_id: string | null;
  mnemonic: string | null;
  mnemonic_id: string | null;
  meanings: string[];
  meanings_id: string[];
  readings_on: string[];
  readings_kun: string[];
  components: string[];
  radicals: string[];
  soundHooks: KanjiSoundHook[];
  vocab: Array<KanjiVocab & { id?: string }>;
}

export interface KanjiCsvPreviewItem {
  character: string;
  action: "create" | "update" | "unchanged" | "error";
  fieldsFilled: string[];
  vocabsAdded: number;
  vocabsMerged: number;
  examplesAdded: number;
  error?: string;
}

export interface KanjiCsvPlanResult {
  summary: {
    totalRows: number;
    kanjiCreated: number;
    kanjiUpdated: number;
    kanjiUnchanged: number;
    errorRows: number;
    vocabsAdded: number;
    vocabsMerged: number;
    examplesAdded: number;
  };
  previewItems: KanjiCsvPreviewItem[];
  operations: KanjiCsvMergeOperation[];
}

export interface KanjiCsvMergeOperation {
  character: string;
  action: "create" | "update";
  createKanji?: {
    character: string;
    strokes: number;
    jlpt: number;
    subLevel: number;
    meanings: string[];
    meanings_id: string[];
    readings_on: string[];
    readings_kun: string[];
    keyword: string | null;
    keyword_id: string | null;
    mnemonic: string | null;
    mnemonic_id: string | null;
    components: string[];
    radicals: string[];
    soundHooks: KanjiSoundHook[];
  };
  updateKanjiData?: {
    keyword?: string | null;
    keyword_id?: string | null;
    mnemonic?: string | null;
    mnemonic_id?: string | null;
    meanings?: string[];
    meanings_id?: string[];
    readings_on?: string[];
    readings_kun?: string[];
    components?: string[];
    radicals?: string[];
    soundHooks?: KanjiSoundHook[];
  };
  createVocabs: Array<{
    word: string;
    reading: string;
    meanings: string[];
    meanings_id: string[];
    mnemonic: string | null;
    mnemonic_id: string | null;
    examples: VocabExample[];
  }>;
  updateVocabs: Array<{
    id: string;
    meanings?: string[];
    meanings_id?: string[];
    mnemonic?: string | null;
    mnemonic_id?: string | null;
    examples?: VocabExample[];
  }>;
}

const MAX_EXAMPLES_PER_VOCAB = 2;

const RENDAKU_MAP: Record<string, string[]> = {
  か: ["が"], き: ["ぎ"], く: ["ぐ"], け: ["げ"], こ: ["ご"],
  さ: ["ざ"], し: ["じ"], す: ["ず"], せ: ["ぜ"], そ: ["ぞ"],
  た: ["だ"], ち: ["ぢ"], つ: ["づ"], て: ["で"], と: ["ど"],
  は: ["ば", "ぱ"], ひ: ["び", "ぴ"], ふ: ["ぶ", "ぷ"], へ: ["べ", "ぺ"], ほ: ["ぼ", "ぽ"],
};

function toHiragana(input: string): string {
  return input.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function buildReadingMatchCandidates(reading: string): string[] {
  const hira = toHiragana(reading.trim()).replace(/^[-ー]+|[-ー]+$/g, "");
  if (!hira) return [];
  const [stemRaw] = hira.split(".");
  const full = hira.replace(/\./g, "");
  const bases = new Set<string>([full]);
  if (stemRaw && stemRaw.length >= 2) {
    bases.add(stemRaw);
  }
  const all = new Set<string>(bases);
  for (const base of bases) {
    const first = base[0];
    const voicedList = first ? RENDAKU_MAP[first] : undefined;
    if (voicedList) {
      for (const voiced of voicedList) {
        all.add(`${voiced}${base.slice(1)}`);
      }
    }
  }
  return Array.from(all).filter(Boolean);
}

/** Return listed On/Kun readings that are not yet demonstrated by any vocab word's reading. */
export function computeMissingReadings(
  readingsOn: string[],
  readingsKun: string[],
  vocabs: ReadonlyArray<{ reading: string }>
): string[] {
  const vocabReadings = vocabs.map((v) => toHiragana(v.reading)).filter(Boolean);
  const allListed = [...readingsOn, ...readingsKun].map((r) => r.trim()).filter(Boolean);
  const missing: string[] = [];

  for (const r of allListed) {
    const candidates = buildReadingMatchCandidates(r);
    const covered = candidates.some((cand) =>
      vocabReadings.some((vr) => vr.includes(cand))
    );
    if (!covered) {
      missing.push(r);
    }
  }
  return missing;
}

export function isKanjiRecordIncomplete(record: {
  keyword: string | null;
  keyword_id?: string | null;
  mnemonic: string | null;
  mnemonic_id?: string | null;
  meanings?: string[];
  meanings_id: string[];
  readings_on: string[];
  readings_kun: string[];
  vocab: Array<{ reading: string; examples?: VocabExample[] }>;
}): boolean {
  if (
    !record.keyword?.trim() ||
    !record.keyword_id?.trim() ||
    !record.mnemonic?.trim() ||
    !record.mnemonic_id?.trim() ||
    (record.meanings !== undefined && record.meanings.length === 0) ||
    record.meanings_id.length === 0
  ) {
    return true;
  }
  if (record.vocab.length < 10) return true;
  if (computeMissingReadings(record.readings_on, record.readings_kun, record.vocab).length > 0) {
    return true;
  }
  return record.vocab.some(
    (v) =>
      !v.examples ||
      v.examples.length === 0 ||
      v.examples.some((ex) => !ex.en?.trim() || !ex.id?.trim())
  );
}

function escapeCsvCell(value: string): string {
  if (/[",\r\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** Serialize Kanji + nested Vocab records into RFC 4180 UTF-8 BOM CSV (audioUrl intentionally omitted). */
export function serializeKanjiCsv(records: readonly KanjiCsvRecord[]): string {
  const lines: string[] = [KANJI_CSV_HEADERS.join(",")];

  for (const rec of records) {
    const missing = computeMissingReadings(rec.readings_on, rec.readings_kun, rec.vocab);
    const cleanVocab = rec.vocab.map((v) => ({
      word: v.word,
      reading: v.reading,
      meanings: v.meanings,
      meanings_id: v.meanings_id ?? [],
      ...(v.mnemonic ? { mnemonic: v.mnemonic } : {}),
      ...(v.mnemonic_id ? { mnemonic_id: v.mnemonic_id } : {}),
      examples: (v.examples ?? []).map((ex) => ({
        ja: ex.ja,
        ...(ex.furigana ? { furigana: ex.furigana } : {}),
        en: ex.en,
        ...(ex.id ? { id: ex.id } : {}),
      })),
    }));

    const cells = [
      rec.character,
      String(rec.jlpt),
      String(rec.subLevel),
      String(rec.strokes),
      rec.keyword ?? "",
      rec.keyword_id ?? "",
      rec.mnemonic ?? "",
      rec.mnemonic_id ?? "",
      rec.meanings.join(" | "),
      rec.meanings_id.join(" | "),
      rec.readings_on.join(" | "),
      rec.readings_kun.join(" | "),
      rec.components.join(" | "),
      rec.radicals.join(" | "),
      String(rec.vocab.length),
      missing.join(" | "),
      JSON.stringify(rec.soundHooks ?? []),
      JSON.stringify(cleanVocab),
    ];

    lines.push(cells.map(escapeCsvCell).join(","));
  }

  return `\uFEFF${lines.join("\r\n")}`;
}

/** Parse RFC 4180 CSV text (including UTF-8 BOM & multiline quoted JSON cells) into header-keyed objects. */
export function parseKanjiCsv(rawText: string): {
  headers: string[];
  rows: Array<Record<string, string>>;
} {
  const text = rawText.replace(/^\uFEFF/, "");
  const matrix: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      if (text[i + 1] === "\n") i += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) matrix.push(row);
      row = [];
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) matrix.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell.trim() !== "")) matrix.push(row);
  }

  if (matrix.length === 0) {
    return { headers: [], rows: [] };
  }

  const headers = matrix[0].map((h) => h.trim());
  const rows: Array<Record<string, string>> = [];
  for (let r = 1; r < matrix.length; r++) {
    const cells = matrix[r];
    const obj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c++) {
      obj[headers[c]] = (cells[c] ?? "").trim();
    }
    rows.push(obj);
  }

  return { headers, rows };
}

function splitListCell(value: string | undefined): string[] {
  if (!value) return [];
  const sep = value.includes("|") ? "|" : ",";
  return value
    .split(sep)
    .map((s) => s.trim())
    .filter(Boolean);
}

function unionStringArray(existing: readonly string[], incoming: readonly string[]): {
  next: string[];
  changed: boolean;
} {
  const seen = new Set(existing.map((s) => s.trim()).filter(Boolean));
  const next = Array.from(seen);
  let changed = false;
  for (const item of incoming) {
    const trimmed = item.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      next.push(trimmed);
      changed = true;
    }
  }
  return { next, changed };
}

function mergeSoundHooks(existing: readonly KanjiSoundHook[], incoming: readonly KanjiSoundHook[]): {
  next: KanjiSoundHook[];
  changed: boolean;
} {
  const next = existing.map((h) => ({ ...h }));
  const byReading = new Map<string, number>();
  next.forEach((h, idx) => byReading.set(h.r.trim(), idx));
  let changed = false;

  for (const hook of incoming) {
    const r = hook.r.trim();
    const textEn = (hook.hook ?? "").trim();
    const textId = (hook.hook_id ?? "").trim();
    if (!r || (!textEn && !textId)) continue;

    const curIdx = byReading.get(r);
    if (curIdx !== undefined) {
      const cur = next[curIdx];
      let updatedHook = false;
      const patched = { ...cur };
      if (!cur.hook?.trim() && textEn) {
        patched.hook = textEn;
        updatedHook = true;
      }
      if (!cur.hook_id?.trim() && textId) {
        patched.hook_id = textId;
        updatedHook = true;
      }
      if (updatedHook) {
        next[curIdx] = patched;
        changed = true;
      }
      continue;
    }

    byReading.set(r, next.length);
    next.push({
      r,
      hook: textEn || textId,
      ...(textId ? { hook_id: textId } : {}),
      ...(hook.emoji ? { emoji: hook.emoji } : {}),
    });
    changed = true;
  }
  return { next, changed };
}

function mergeExamples(existing: readonly VocabExample[], incoming: readonly VocabExample[]): {
  next: VocabExample[];
  added: number;
  changed: boolean;
} {
  const next = existing.map((ex) => ({ ...ex }));
  const byJa = new Map<string, number>();
  next.forEach((ex, idx) => byJa.set(ex.ja.trim(), idx));

  let added = 0;
  let changed = false;

  for (const inc of incoming) {
    const ja = inc.ja.trim();
    const en = (inc.en ?? "").trim();
    const id = (inc.id ?? "").trim();
    if (!ja || (!en && !id)) continue;

    const existingIdx = byJa.get(ja);
    if (existingIdx !== undefined) {
      const cur = next[existingIdx];
      const patched = { ...cur };
      let updatedEx = false;
      if (!cur.furigana && inc.furigana?.trim()) {
        patched.furigana = inc.furigana.trim();
        updatedEx = true;
      }
      if (!cur.en?.trim() && en) {
        patched.en = en;
        updatedEx = true;
      }
      if (!cur.id?.trim() && id) {
        patched.id = id;
        updatedEx = true;
      }
      if (updatedEx) {
        next[existingIdx] = patched;
        changed = true;
      }
      continue;
    }

    if (next.length >= MAX_EXAMPLES_PER_VOCAB) continue;

    byJa.set(ja, next.length);
    next.push({
      ja,
      en,
      ...(id ? { id } : {}),
      ...(inc.furigana?.trim() ? { furigana: inc.furigana.trim() } : {}),
    });
    added += 1;
    changed = true;
  }

  return { next, added, changed };
}

function parseJsonArray<T>(raw: string | undefined, label: string): { ok: true; value: T[] } | { ok: false; error: string } {
  if (!raw || !raw.trim()) return { ok: true, value: [] };
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return { ok: false, error: `${label} harus berupa array JSON` };
    }
    return { ok: true, value: parsed as T[] };
  } catch {
    return { ok: false, error: `Format JSON tidak valid pada ${label}` };
  }
}

/** Plan non-destructive merge/upsert operations without mutating the database. */
export function planKanjiCsvMerge(
  csvRows: ReadonlyArray<Record<string, string>>,
  existingMap: ReadonlyMap<string, KanjiCsvRecord>
): KanjiCsvPlanResult {
  const summary = {
    totalRows: csvRows.length,
    kanjiCreated: 0,
    kanjiUpdated: 0,
    kanjiUnchanged: 0,
    errorRows: 0,
    vocabsAdded: 0,
    vocabsMerged: 0,
    examplesAdded: 0,
  };
  const previewItems: KanjiCsvPreviewItem[] = [];
  const operations: KanjiCsvMergeOperation[] = [];

  for (let i = 0; i < csvRows.length; i++) {
    const row = csvRows[i];
    const character = (row.character ?? "").trim();
    if (!character) {
      summary.errorRows += 1;
      previewItems.push({
        character: `Baris ${i + 2}`,
        action: "error",
        fieldsFilled: [],
        vocabsAdded: 0,
        vocabsMerged: 0,
        examplesAdded: 0,
        error: "Kolom character kosong",
      });
      continue;
    }

    const hooksParsed = parseJsonArray<KanjiSoundHook>(row.soundHooksJson, "soundHooksJson");
    if (!hooksParsed.ok) {
      summary.errorRows += 1;
      previewItems.push({
        character,
        action: "error",
        fieldsFilled: [],
        vocabsAdded: 0,
        vocabsMerged: 0,
        examplesAdded: 0,
        error: hooksParsed.error,
      });
      continue;
    }

    const vocabsParsed = parseJsonArray<Partial<KanjiVocab>>(row.vocabJson, "vocabJson");
    if (!vocabsParsed.ok) {
      summary.errorRows += 1;
      previewItems.push({
        character,
        action: "error",
        fieldsFilled: [],
        vocabsAdded: 0,
        vocabsMerged: 0,
        examplesAdded: 0,
        error: vocabsParsed.error,
      });
      continue;
    }

    const cleanHooks = hooksParsed.value
      .filter((h): h is KanjiSoundHook => Boolean(h && typeof h.r === "string" && (typeof h.hook === "string" || typeof h.hook_id === "string")))
      .map((h) => ({
        r: h.r.trim(),
        hook: typeof h.hook === "string" ? h.hook.trim() : "",
        ...(typeof h.hook_id === "string" && h.hook_id.trim() ? { hook_id: h.hook_id.trim() } : {}),
        ...(typeof h.emoji === "string" && h.emoji.trim() ? { emoji: h.emoji.trim() } : {}),
      }))
      .filter((h) => h.r && (h.hook || h.hook_id));
    const cleanIncomingVocabs = vocabsParsed.value
      .filter((v) => Boolean(v && typeof v.word === "string" && v.word.trim() && typeof v.reading === "string" && v.reading.trim()))
      .map((v) => ({
        word: v.word!.trim(),
        reading: v.reading!.trim(),
        meanings: Array.isArray(v.meanings) ? v.meanings.map((m) => String(m).trim()).filter(Boolean) : [],
        meanings_id: Array.isArray(v.meanings_id) ? v.meanings_id.map((m) => String(m).trim()).filter(Boolean) : [],
        mnemonic: typeof v.mnemonic === "string" && v.mnemonic.trim() ? v.mnemonic.trim() : null,
        mnemonic_id: typeof v.mnemonic_id === "string" && v.mnemonic_id.trim() ? v.mnemonic_id.trim() : null,
        examples: (Array.isArray(v.examples) ? v.examples : [])
          .filter((ex): ex is VocabExample => Boolean(ex && typeof ex.ja === "string" && (typeof ex.en === "string" || typeof ex.id === "string")))
          .map((ex) => ({
            ja: ex.ja.trim(),
            en: typeof ex.en === "string" ? ex.en.trim() : "",
            ...(typeof ex.id === "string" && ex.id.trim() ? { id: ex.id.trim() } : {}),
            ...(ex.furigana?.trim() ? { furigana: ex.furigana.trim() } : {}),
          }))
          .filter((ex) => ex.ja && (ex.en || ex.id))
          .slice(0, MAX_EXAMPLES_PER_VOCAB),
      }));

    const existing = existingMap.get(character);
    if (!existing) {
      summary.kanjiCreated += 1;
      summary.vocabsAdded += cleanIncomingVocabs.length;
      const exCount = cleanIncomingVocabs.reduce((acc, v) => acc + v.examples.length, 0);
      summary.examplesAdded += exCount;
      previewItems.push({
        character,
        action: "create",
        fieldsFilled: ["newKanji"],
        vocabsAdded: cleanIncomingVocabs.length,
        vocabsMerged: 0,
        examplesAdded: exCount,
      });
      operations.push({
        character,
        action: "create",
        createKanji: {
          character,
          strokes: Math.max(1, parseInt(row.strokes || "", 10) || 1),
          jlpt: Math.min(5, Math.max(1, parseInt(row.jlpt || "", 10) || 5)),
          subLevel: Math.max(1, parseInt(row.subLevel || "", 10) || 1),
          meanings: splitListCell(row.meanings),
          meanings_id: splitListCell(row.meanings_id),
          readings_on: splitListCell(row.readings_on),
          readings_kun: splitListCell(row.readings_kun),
          keyword: row.keyword?.trim() || null,
          keyword_id: row.keyword_id?.trim() || null,
          mnemonic: row.mnemonic?.trim() || null,
          mnemonic_id: row.mnemonic_id?.trim() || null,
          components: splitListCell(row.components),
          radicals: splitListCell(row.radicals),
          soundHooks: cleanHooks,
        },
        createVocabs: cleanIncomingVocabs,
        updateVocabs: [],
      });
      continue;
    }

    // Existing Kanji -> non-destructive merge
    const fieldsFilled: string[] = [];
    const updateKanjiData: NonNullable<KanjiCsvMergeOperation["updateKanjiData"]> = {};

    if (!existing.keyword?.trim() && row.keyword?.trim()) {
      updateKanjiData.keyword = row.keyword.trim();
      fieldsFilled.push("keyword");
    }
    if (!existing.keyword_id?.trim() && row.keyword_id?.trim()) {
      updateKanjiData.keyword_id = row.keyword_id.trim();
      fieldsFilled.push("keyword_id");
    }
    if (!existing.mnemonic?.trim() && row.mnemonic?.trim()) {
      updateKanjiData.mnemonic = row.mnemonic.trim();
      fieldsFilled.push("mnemonic");
    }
    if (!existing.mnemonic_id?.trim() && row.mnemonic_id?.trim()) {
      updateKanjiData.mnemonic_id = row.mnemonic_id.trim();
      fieldsFilled.push("mnemonic_id");
    }

    const arrayFields = [
      ["meanings", existing.meanings, splitListCell(row.meanings)],
      ["meanings_id", existing.meanings_id, splitListCell(row.meanings_id)],
      ["readings_on", existing.readings_on, splitListCell(row.readings_on)],
      ["readings_kun", existing.readings_kun, splitListCell(row.readings_kun)],
      ["components", existing.components, splitListCell(row.components)],
      ["radicals", existing.radicals, splitListCell(row.radicals)],
    ] as const;

    for (const [key, curArr, incArr] of arrayFields) {
      const merged = unionStringArray(curArr, incArr);
      if (merged.changed) {
        updateKanjiData[key] = merged.next;
        fieldsFilled.push(key);
      }
    }

    const mergedHooks = mergeSoundHooks(existing.soundHooks, cleanHooks);
    if (mergedHooks.changed) {
      updateKanjiData.soundHooks = mergedHooks.next;
      fieldsFilled.push("soundHooks");
    }

    // Merge Vocab by word
    const existingVocabByWord = new Map<string, KanjiVocab & { id?: string }>();
    for (const ev of existing.vocab) {
      if (!existingVocabByWord.has(ev.word)) {
        existingVocabByWord.set(ev.word, ev);
      }
    }

    const createVocabs: KanjiCsvMergeOperation["createVocabs"] = [];
    const updateVocabs: KanjiCsvMergeOperation["updateVocabs"] = [];
    const seenWords = new Set<string>(existingVocabByWord.keys());
    let rowVocabsAdded = 0;
    let rowVocabsMerged = 0;
    let rowExamplesAdded = 0;

    for (const iv of cleanIncomingVocabs) {
      const curVocab = existingVocabByWord.get(iv.word);
      if (!curVocab) {
        if (seenWords.has(iv.word)) continue;
        seenWords.add(iv.word);
        createVocabs.push(iv);
        rowVocabsAdded += 1;
        rowExamplesAdded += iv.examples.length;
        continue;
      }
      if (!curVocab.id) continue;

      const vUpdate: KanjiCsvMergeOperation["updateVocabs"][number] = { id: curVocab.id };
      let vChanged = false;

      const mEn = unionStringArray(curVocab.meanings, iv.meanings);
      if (mEn.changed) {
        vUpdate.meanings = mEn.next;
        vChanged = true;
      }
      const mId = unionStringArray(curVocab.meanings_id ?? [], iv.meanings_id);
      if (mId.changed) {
        vUpdate.meanings_id = mId.next;
        vChanged = true;
      }
      if (!curVocab.mnemonic?.trim() && iv.mnemonic) {
        vUpdate.mnemonic = iv.mnemonic;
        vChanged = true;
      }
      if (!curVocab.mnemonic_id?.trim() && iv.mnemonic_id) {
        vUpdate.mnemonic_id = iv.mnemonic_id;
        vChanged = true;
      }
      const exMerged = mergeExamples(curVocab.examples ?? [], iv.examples);
      if (exMerged.changed) {
        vUpdate.examples = exMerged.next;
        rowExamplesAdded += exMerged.added;
        vChanged = true;
      }

      if (vChanged) {
        updateVocabs.push(vUpdate);
        rowVocabsMerged += 1;
      }
    }

    const hasChange = fieldsFilled.length > 0 || createVocabs.length > 0 || updateVocabs.length > 0;
    if (!hasChange) {
      summary.kanjiUnchanged += 1;
      continue;
    }

    summary.kanjiUpdated += 1;
    summary.vocabsAdded += rowVocabsAdded;
    summary.vocabsMerged += rowVocabsMerged;
    summary.examplesAdded += rowExamplesAdded;
    previewItems.push({
      character,
      action: "update",
      fieldsFilled,
      vocabsAdded: rowVocabsAdded,
      vocabsMerged: rowVocabsMerged,
      examplesAdded: rowExamplesAdded,
    });
    operations.push({
      character,
      action: "update",
      ...(Object.keys(updateKanjiData).length > 0 ? { updateKanjiData } : {}),
      createVocabs,
      updateVocabs,
    });
  }

  return { summary, previewItems, operations };
}

/** Generate a copy-ready AI prompt guiding CSV completion cleanly. */
export function buildKanjiEnrichmentPrompt(levelLabel: string): string {
  return [
    `Kamu adalah guru bahasa Jepang JLPT. Lengkapi file CSV kanji (${levelLabel}) berikut dengan konten BILINGUAL (Bahasa Inggris & Bahasa Indonesia) agar siap di-import kembali ke sistem KanjiPaham.`,
    "",
    "Aturan ketat format CSV:",
    "1. JANGAN ubah nama header kolom, kolom character, jlpt, subLevel, atau menghapus data lama yang sudah terisi.",
    "2. Lengkapi kolom yang kosong secara berpasangan (EN + ID):",
    "   - keyword (1-2 kata kunci singkat bahasa Inggris) & keyword_id (1-2 kata kunci singkat bahasa Indonesia)",
    "   - mnemonic (cerita pendek mudah diingat bahasa Inggris) & mnemonic_id (cerita pendek mudah diingat bahasa Indonesia)",
    "   - meanings (arti bahasa Inggris, pisahkan dengan ` | `) & meanings_id (arti bahasa Indonesia, pisahkan dengan ` | `)",
    "   - soundHooksJson (array JSON `[{ \"r\": \"ON/KUN\", \"hook\": \"English sound hook\", \"hook_id\": \"pengait bunyi Indonesia\", \"emoji\": \"🔔\" }]`)",
    "3. Pada `vocabJson` (array JSON):",
    "   - Pertahankan seluruh vocab lama (termasuk field yang sudah terisi) tanpa menghapusnya; cukup lengkapi field yang masih kosong.",
    "   - Tambahkan vocab umum JLPT sehingga tiap kanji punya **minimal 10 contoh kosakata** (jika kata umumnya tersedia) **DAN wajib ada minimal 1 contoh kata untuk setiap bacaan di `missingReadings`** (serta seluruh `readings_on` & `readings_kun`).",
    "   - Format tiap item vocab wajib bilingual EN + ID: `{ \"word\": \"会話\", \"reading\": \"かいわ\", \"meanings\": [\"conversation\"], \"meanings_id\": [\"percakapan\"], \"mnemonic\": \"short EN tip\", \"mnemonic_id\": \"tips singkat ID\", \"examples\": [...] }`.",
    "   - Tiap vocab wajib punya **maksimal 2 contoh kalimat** format `{ \"ja\": \"...\", \"furigana\": \"{会話|かいわ}を...\", \"en\": \"English translation\", \"id\": \"Terjemahan bahasa Indonesia\" }`.",
    "4. Pastikan seluruh JSON dalam `soundHooksJson` dan `vocabJson` valid (RFC 4180 CSV double-escaped quotes) dan kembalikan output HANYA sebagai file/isi CSV utuh yang siap download.",
  ].join("\n");
}
