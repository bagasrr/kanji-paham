"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Copy, Download, FileSpreadsheet, Loader2, ShieldCheck, Upload, X } from "lucide-react";
import { buildKanjiEnrichmentPrompt, type KanjiCsvPreviewItem } from "@/lib/kanji-csv";
import { useToast } from "@/components/Toast";

export interface AsyncCsvImportPayload {
  csvText: string;
  fileName: string;
  totalTarget: number;
}

interface Props {
  initialTab: "export" | "import";
  initialLevel: string;
  isImporting?: boolean;
  onStartAsyncImport?: (payload: AsyncCsvImportPayload) => void;
  onClose: () => void;
  onImported: () => void;
}

interface ImportApiResponse {
  committed?: boolean;
  error?: string;
  summary?: {
    totalRows: number;
    kanjiCreated: number;
    kanjiUpdated: number;
    kanjiUnchanged: number;
    errorRows: number;
    vocabsAdded: number;
    vocabsMerged: number;
    examplesAdded: number;
  };
  previewItems?: KanjiCsvPreviewItem[];
  hasMorePreview?: boolean;
}

async function parseJsonSafe(res: Response): Promise<ImportApiResponse> {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text) as ImportApiResponse;
  } catch {
    return {};
  }
}

function buildExportQuery(
  level: string,
  onlyIncomplete: boolean,
  subFrom: string,
  subTo: string,
  extra?: Record<string, string>
): URLSearchParams {
  const sp = new URLSearchParams({ level, onlyIncomplete: String(onlyIncomplete), ...extra });
  if (level !== "all") {
    if (subFrom) sp.set("subLevelFrom", subFrom);
    if (subTo) sp.set("subLevelTo", subTo);
  }
  return sp;
}

export function KanjiCsvModal({
  initialTab,
  initialLevel,
  isImporting = false,
  onStartAsyncImport,
  onClose,
  onImported,
}: Props) {
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [tab, setTab] = useState<"export" | "import">(initialTab);
  const [level, setLevel] = useState<string>(initialLevel || "all");
  const [subFrom, setSubFrom] = useState<string>("");
  const [subTo, setSubTo] = useState<string>("");
  const [onlyIncomplete, setOnlyIncomplete] = useState<boolean>(true);
  const [countInfo, setCountInfo] = useState<{
    totalMatched: number;
    totalInScope: number;
    availableSubLevels?: number[];
  } | null>(null);
  const [countError, setCountError] = useState<string>("");
  const [loadingCount, setLoadingCount] = useState(false);

  const [fileName, setFileName] = useState<string>("");
  const [csvText, setCsvText] = useState<string>("");
  const [preview, setPreview] = useState<ImportApiResponse | null>(null);
  const [busy, setBusy] = useState<"preview" | "commit" | null>(null);

  const availableSubLevels = countInfo?.availableSubLevels ?? [];

  useEffect(() => {
    if (tab !== "export") return;
    const controller = new AbortController();
    const sp = buildExportQuery(level, onlyIncomplete, subFrom, subTo, { countOnly: "1" });

    const rafId = window.requestAnimationFrame(() => {
      setLoadingCount(true);
      setCountError("");
    });
    fetch(`/api/admin/kanji/export?${sp.toString()}`, { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as { totalMatched: number; totalInScope: number; availableSubLevels?: number[] };
      })
      .then((data) => setCountInfo(data))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setCountInfo(null);
        setCountError(err instanceof Error ? err.message : "Gagal");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingCount(false);
      });

    return () => {
      window.cancelAnimationFrame(rafId);
      controller.abort();
    };
  }, [tab, level, subFrom, subTo, onlyIncomplete]);

  function buildExportHref() {
    return `/api/admin/kanji/export?${buildExportQuery(level, onlyIncomplete, subFrom, subTo).toString()}`;
  }

  function subRangeLabel() {
    if (level === "all" || (!subFrom && !subTo)) return "";
    if (subFrom && subFrom === subTo) return ` Sub ${subFrom}`;
    return ` Sub ${subFrom || "awal"}–${subTo || "akhir"}`;
  }

  async function handleCopyPrompt() {
    const label = level === "all" ? "Semua Level" : `JLPT N${level}${subRangeLabel()}`;
    try {
      await navigator.clipboard.writeText(buildKanjiEnrichmentPrompt(label));
      showToast("Prompt AI untuk CSV disalin!", "success");
    } catch {
      showToast("Gagal menyalin ke clipboard.", "error");
    }
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const text = await file.text();
    setFileName(file.name);
    setCsvText(text);
    setPreview(null);
    setBusy("preview");

    try {
      const res = await fetch("/api/admin/kanji/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csvText: text, mode: "preview" }),
      });
      const data = await parseJsonSafe(res);
      if (!res.ok) {
        showToast(data.error || "Gagal membaca file CSV. Pastikan format file valid.", "error");
        return;
      }
      setPreview(data);
    } catch {
      showToast("Terjadi kesalahan saat menganalisis CSV.", "error");
    } finally {
      setBusy(null);
    }
  }

  async function handleCommitImport() {
    if (!csvText || !preview?.summary || isImporting) return;
    if (onStartAsyncImport) {
      onStartAsyncImport({
        csvText,
        fileName: fileName || "kanji-import.csv",
        totalTarget: preview.summary.kanjiCreated + preview.summary.kanjiUpdated,
      });
      onClose();
      return;
    }

    setBusy("commit");
    try {
      const res = await fetch("/api/admin/kanji/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ csvText, mode: "commit" }),
      });
      const data = await parseJsonSafe(res);
      if (!res.ok) {
        showToast(data.error || "Gagal mengimpor CSV. Silakan coba lagi.", "error");
        return;
      }
      const s = data.summary;
      showToast(
        `Merge selesai: ${s?.kanjiUpdated ?? 0} diupdate, ${s?.kanjiCreated ?? 0} kanji baru, +${s?.vocabsAdded ?? 0} kosakata, +${s?.examplesAdded ?? 0} kalimat.`,
        "success"
      );
      onImported();
      onClose();
    } catch {
      showToast("Terjadi kesalahan saat menyimpan import.", "error");
    } finally {
      setBusy(null);
    }
  }

  const summary = preview?.summary;
  const hasApplicableChanges = Boolean(summary && summary.kanjiCreated + summary.kanjiUpdated > 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-surface rounded-2xl border border-border-color shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="p-4 sm:p-5 bg-[#800020] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <FileSpreadsheet size={20} />
            <h2 className="text-base sm:text-lg font-bold">CSV Kanji (Export &amp; Merge Import)</h2>
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/15 cursor-pointer" aria-label="Tutup">
            <X size={18} />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="flex border-b border-border-color bg-card-muted/20 px-4 sm:px-5 pt-2 gap-2">
          <button
            type="button"
            onClick={() => setTab("export")}
            className={`px-3 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
              tab === "export" ? "border-[#800020] text-[#800020] dark:text-[#F28482]" : "border-transparent text-text-muted"
            }`}
          >
            Download CSV
          </button>
          <button
            type="button"
            onClick={() => setTab("import")}
            className={`px-3 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
              tab === "import" ? "border-[#800020] text-[#800020] dark:text-[#F28482]" : "border-transparent text-text-muted"
            }`}
          >
            Import Merge CSV
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 text-sm">
          {tab === "export" ? (
            <>
              <p className="text-xs text-text-muted leading-relaxed">
                Format <strong>1 baris = 1 Kanji</strong> (UTF-8 BOM, aman dibuka di Excel &amp; AI) lengkap dengan kolom{" "}
                <code className="px-1 py-0.5 rounded bg-card-muted text-[11px]">missingReadings</code> dan{" "}
                <code className="px-1 py-0.5 rounded bg-card-muted text-[11px]">vocabJson</code>. Link audio lama sengaja tidak diekspor agar aman saat diedit AI.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1">Level JLPT</label>
                  <select
                    value={level}
                    onChange={(e) => {
                      setLevel(e.target.value);
                      setSubFrom("");
                      setSubTo("");
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface text-sm"
                  >
                    <option value="all">Semua Level (N5–N1)</option>
                    {[5, 4, 3, 2, 1].map((l) => (
                      <option key={l} value={String(l)}>
                        JLPT N{l}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="csv-sub-from" className="block text-xs font-bold text-text-muted mb-1">Dari Sub-Level</label>
                  <select
                    id="csv-sub-from"
                    value={subFrom}
                    disabled={level === "all"}
                    onChange={(e) => {
                      const v = e.target.value;
                      setSubFrom(v);
                      if (v && subTo && Number(subTo) < Number(v)) setSubTo(v);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface text-sm disabled:opacity-50"
                  >
                    <option value="">{level === "all" ? "Pilih level dulu" : "Awal"}</option>
                    {availableSubLevels.map((s) => (
                      <option key={s} value={String(s)}>
                        Sub {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="csv-sub-to" className="block text-xs font-bold text-text-muted mb-1">Sampai Sub-Level</label>
                  <select
                    id="csv-sub-to"
                    value={subTo}
                    disabled={level === "all"}
                    onChange={(e) => {
                      const v = e.target.value;
                      setSubTo(v);
                      if (v && subFrom && Number(subFrom) > Number(v)) setSubFrom(v);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface text-sm disabled:opacity-50"
                  >
                    <option value="">{level === "all" ? "Pilih level dulu" : "Akhir"}</option>
                    {availableSubLevels.map((s) => (
                      <option key={s} value={String(s)}>
                        Sub {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-border-color bg-card-muted/20 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyIncomplete}
                  onChange={(e) => setOnlyIncomplete(e.target.checked)}
                  className="mt-0.5 accent-[#800020]"
                />
                <div className="text-xs leading-relaxed">
                  <span className="font-bold text-text-main block">Hanya kanji yang belum lengkap</span>
                  <span className="text-text-muted">
                    Menyaring kanji yang kosakatanya &lt; 10, masih punya bacaan On/Kun tanpa contoh (<code className="text-[11px]">missingReadings</code>), belum lengkap keyword/mnemonic/arti (EN+ID), atau contoh kalimat belum lengkap EN+ID.
                  </span>
                </div>
              </label>

              <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-card-muted/30 border border-border-color text-xs">
                <span className="text-text-muted">Kanji siap diekspor{subRangeLabel() ? ` (N${level}${subRangeLabel()})` : ""}:</span>
                <span className="font-bold text-text-main flex items-center gap-1.5">
                  {loadingCount && <Loader2 size={13} className="animate-spin text-[#800020]" />}
                  {countError ? (
                    <span className="text-error">Gagal memuat ({countError})</span>
                  ) : countInfo ? (
                    `${countInfo.totalMatched} dari ${countInfo.totalInScope} kanji`
                  ) : (
                    "Menghitung..."
                  )}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <a
                  href={buildExportHref()}
                  download
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#800020] hover:bg-[#660019] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Download size={16} />
                  Download CSV
                </a>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border-color bg-surface hover:bg-card-muted text-xs sm:text-sm font-semibold text-text-main flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Copy size={15} />
                  Copy Prompt AI
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-success/10 border border-success/30 text-xs text-text-main">
                <ShieldCheck size={16} className="text-success shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Merge Aman (Non-Destructive):</strong> data terisi di database, kosakata lama, dan URL audio{" "}
                  <strong>tidak akan tertimpa/terhapus</strong>. Hanya kolom kosong, kosakata baru, dan maksimal 2 contoh kalimat per kata yang digabungkan.
                </p>
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,text/csv"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={busy !== null}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-5 px-4 rounded-2xl border-2 border-dashed border-border-color hover:border-[#800020] bg-card-muted/15 flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer disabled:opacity-50"
                >
                  {busy === "preview" ? (
                    <Loader2 size={22} className="animate-spin text-[#800020]" />
                  ) : (
                    <Upload size={22} className="text-[#800020]" />
                  )}
                  <span className="text-xs sm:text-sm font-bold text-text-main">
                    {fileName ? `File dipilih: ${fileName}` : "Pilih file .csv hasil lengkapan AI"}
                  </span>
                  <span className="text-[11px] text-text-muted">Otomatis menampilkan preview perubahan sebelum disimpan ke database</span>
                </button>
              </div>

              {summary && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div className="p-2.5 rounded-xl border border-border-color bg-card-muted/20">
                      <span className="block text-[11px] text-text-muted">Kanji Diupdate</span>
                      <span className="text-lg font-bold text-[#800020] dark:text-[#F28482]">{summary.kanjiUpdated}</span>
                    </div>
                    <div className="p-2.5 rounded-xl border border-border-color bg-card-muted/20">
                      <span className="block text-[11px] text-text-muted">Kanji Baru</span>
                      <span className="text-lg font-bold text-success">{summary.kanjiCreated}</span>
                    </div>
                    <div className="p-2.5 rounded-xl border border-border-color bg-card-muted/20">
                      <span className="block text-[11px] text-text-muted">Kosakata + / Merge</span>
                      <span className="text-lg font-bold text-text-main">
                        +{summary.vocabsAdded} / {summary.vocabsMerged}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl border border-border-color bg-card-muted/20">
                      <span className="block text-[11px] text-text-muted">Kalimat Baru</span>
                      <span className="text-lg font-bold text-text-main">+{summary.examplesAdded}</span>
                    </div>
                  </div>

                  {summary.errorRows > 0 && (
                    <p className="text-xs font-semibold text-error">
                      {summary.errorRows} baris bermasalah dan akan dilewati. Periksa detail di bawah.
                    </p>
                  )}

                  {preview?.previewItems && preview.previewItems.length > 0 ? (
                    <div className="border border-border-color rounded-xl max-h-56 overflow-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead className="sticky top-0 bg-card-muted border-b border-border-color text-text-muted">
                          <tr>
                            <th className="p-2.5 font-bold">Kanji</th>
                            <th className="p-2.5 font-bold">Aksi</th>
                            <th className="p-2.5 font-bold">Perubahan</th>
                          </tr>
                        </thead>
                        <tbody>
                          {preview.previewItems.map((item, idx) => (
                            <tr key={`${item.character}-${idx}`} className="border-b border-border-color/60 last:border-b-0">
                              <td className="p-2.5 font-jp text-base font-bold text-text-main">{item.character}</td>
                              <td className="p-2.5">
                                <span
                                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                                    item.action === "error"
                                      ? "bg-error/15 text-error"
                                      : item.action === "create"
                                        ? "bg-success/15 text-success"
                                        : "bg-[#800020]/10 text-[#800020] dark:text-[#F28482]"
                                  }`}
                                >
                                  {item.action}
                                </span>
                              </td>
                              <td className="p-2.5 text-text-muted">
                                {item.error ? (
                                  <span className="text-error">{item.error}</span>
                                ) : (
                                  <span>
                                    {[
                                      item.fieldsFilled.length > 0 ? `Field: ${item.fieldsFilled.join(", ")}` : "",
                                      item.vocabsAdded > 0 ? `+${item.vocabsAdded} kata` : "",
                                      item.vocabsMerged > 0 ? `${item.vocabsMerged} kata dilengkapi` : "",
                                      item.examplesAdded > 0 ? `+${item.examplesAdded} kalimat` : "",
                                    ]
                                      .filter(Boolean)
                                      .join(" · ")}
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {preview.hasMorePreview && (
                        <p className="p-2 text-[11px] text-center text-text-subtle bg-card-muted/20">
                          Menampilkan 100 baris perubahan pertama.
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs text-text-muted text-center py-3">
                      Tidak ada data baru atau kolom kosong yang perlu ditambahkan ({summary.kanjiUnchanged} baris sudah lengkap/sama).
                    </p>
                  )}

                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl border border-border-color text-xs font-semibold cursor-pointer"
                    >
                      Tutup
                    </button>
                    {isImporting && (
                      <span className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                        Proses import sebelumnya masih berjalan...
                      </span>
                    )}
                    <button
                      type="button"
                      disabled={busy !== null || isImporting || !hasApplicableChanges}
                      onClick={handleCommitImport}
                      className="px-4 py-2 rounded-xl bg-[#800020] hover:bg-[#660019] text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-45 cursor-pointer"
                    >
                      {busy === "commit" ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle2 size={14} />}
                      Terapkan Merge ({summary.kanjiCreated + summary.kanjiUpdated} Kanji)
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
