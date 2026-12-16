"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRightLeft, Edit3, Layers, Plus, Search, Trash2, Users, X } from "lucide-react";
import { useToast } from "@/components/Toast";

interface SubLevelRow {
  id: number;
  levelId: number;
  number: number;
  title: string;
  title_id: string | null;
  description: string | null;
  description_id: string | null;
  sortOrder: number;
  _count: { kanjis: number };
}

interface LevelRow {
  id: number;
  label: string;
  title: string;
  title_id: string | null;
  description: string | null;
  description_id: string | null;
  sortOrder: number;
  _count: { kanjis: number; subLevels: number };
  subLevels: SubLevelRow[];
}

interface KanjiSummaryItem {
  character: string;
  jlpt: number;
  subLevel: number;
  freq: number | null;
  strokes: number;
  meanings: string[];
  meanings_id: string[];
  keyword: string | null;
  keyword_id: string | null;
}

export default function AdminLevelsPage() {
  const { showToast } = useToast();

  const [levels, setLevels] = useState<LevelRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeLevelId, setActiveLevelId] = useState<number>(5);

  // Edit Level modal
  const [editLevel, setEditLevel] = useState<LevelRow | null>(null);
  const [savingLevel, setSavingLevel] = useState(false);

  // Create / Edit SubLevel modal
  const [subModalMode, setSubModalMode] = useState<"create" | "edit" | null>(null);
  const [subForm, setSubForm] = useState({
    id: 0,
    levelId: 5,
    number: 1,
    title: "",
    title_id: "",
    description: "",
    description_id: "",
    sortOrder: 1,
  });
  const [savingSub, setSavingSub] = useState(false);

  // Manage & Move Kanji modal
  const [manageSub, setManageSub] = useState<SubLevelRow | null>(null);
  const [subKanjis, setSubKanjis] = useState<KanjiSummaryItem[]>([]);
  const [loadingSubKanjis, setLoadingSubKanjis] = useState(false);
  const [selectedChars, setSelectedChars] = useState<string[]>([]);
  const [targetLevelId, setTargetLevelId] = useState<number>(5);
  const [targetSubLevelId, setTargetSubLevelId] = useState<number>(0);
  const [moving, setMoving] = useState(false);

  // Search other kanjis to pull into this sub-level
  const [pullQuery, setPullQuery] = useState("");
  const [pullResults, setPullResults] = useState<KanjiSummaryItem[]>([]);
  const [searchingPull, setSearchingPull] = useState(false);

  const fetchLevels = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/levels");
    if (res.ok) {
      const data = (await res.json()) as { levels: LevelRow[] };
      setLevels(data.levels);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => {
      void fetchLevels();
    }, 0);
    return () => window.clearTimeout(id);
  }, [fetchLevels]);

  const activeLevel = useMemo(
    () => levels.find((l) => l.id === activeLevelId) ?? levels[0] ?? null,
    [levels, activeLevelId]
  );

  const targetLevelSubs = useMemo(
    () => levels.find((l) => l.id === targetLevelId)?.subLevels ?? [],
    [levels, targetLevelId]
  );

  async function saveLevelEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editLevel || savingLevel) return;
    setSavingLevel(true);
    const res = await fetch(`/api/admin/levels/${editLevel.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        label: editLevel.label,
        title: editLevel.title,
        title_id: editLevel.title_id,
        description: editLevel.description,
        description_id: editLevel.description_id,
        sortOrder: editLevel.sortOrder,
      }),
    });
    setSavingLevel(false);
    if (res.ok) {
      showToast(`Level ${editLevel.label} diperbarui.`, "success");
      setEditLevel(null);
      void fetchLevels();
    } else {
      const err = (await res.json()) as { error?: string };
      showToast(err.error || "Gagal menyimpan level.", "error");
    }
  }

  function openCreateSub() {
    const subs = activeLevel?.subLevels ?? [];
    const nextNum = subs.length > 0 ? Math.max(...subs.map((s) => s.number)) + 1 : 1;
    setSubForm({
      id: 0,
      levelId: activeLevelId,
      number: nextNum,
      title: "",
      title_id: "",
      description: "",
      description_id: "",
      sortOrder: nextNum,
    });
    setSubModalMode("create");
  }

  function openEditSub(sub: SubLevelRow) {
    setSubForm({
      id: sub.id,
      levelId: sub.levelId,
      number: sub.number,
      title: sub.title,
      title_id: sub.title_id ?? "",
      description: sub.description ?? "",
      description_id: sub.description_id ?? "",
      sortOrder: sub.sortOrder,
    });
    setSubModalMode("edit");
  }

  async function saveSubLevel(e: React.FormEvent) {
    e.preventDefault();
    if (savingSub) return;
    setSavingSub(true);

    const url =
      subModalMode === "edit" ? `/api/admin/sublevels/${subForm.id}` : "/api/admin/sublevels";
    const method = subModalMode === "edit" ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        levelId: subForm.levelId,
        number: subForm.number,
        title: subForm.title,
        title_id: subForm.title_id,
        description: subForm.description,
        description_id: subForm.description_id,
        sortOrder: subForm.sortOrder,
      }),
    });

    setSavingSub(false);
    if (res.ok) {
      showToast(
        subModalMode === "edit" ? "Sub-Level diperbarui." : "Sub-Level baru dibuat.",
        "success"
      );
      setSubModalMode(null);
      void fetchLevels();
    } else {
      const err = (await res.json()) as { error?: string };
      showToast(err.error || "Gagal menyimpan Sub-Level.", "error");
    }
  }

  async function handleDeleteSub(sub: SubLevelRow) {
    const res = await fetch(`/api/admin/sublevels/${sub.id}`, { method: "DELETE" });
    if (res.ok) {
      showToast(`Sub-Level #${sub.number} dihapus.`, "success");
      void fetchLevels();
    } else {
      const err = (await res.json()) as { error?: string };
      showToast(err.error || "Gagal menghapus Sub-Level.", "error");
    }
  }

  const loadSubKanjis = useCallback(async (sub: SubLevelRow) => {
    setLoadingSubKanjis(true);
    const res = await fetch(`/api/admin/sublevels/${sub.id}`);
    if (res.ok) {
      const data = (await res.json()) as {
        subLevel: SubLevelRow & { kanjis: KanjiSummaryItem[] };
      };
      setSubKanjis(data.subLevel.kanjis);
    }
    setLoadingSubKanjis(false);
  }, []);

  function openManageKanji(sub: SubLevelRow) {
    setManageSub(sub);
    setSelectedChars([]);
    setTargetLevelId(sub.levelId);
    const subsInSameLevel = levels.find((l) => l.id === sub.levelId)?.subLevels ?? [];
    const alt = subsInSameLevel.find((s) => s.id !== sub.id) ?? subsInSameLevel[0];
    setTargetSubLevelId(alt?.id ?? sub.id);
    setPullQuery("");
    setPullResults([]);
    void loadSubKanjis(sub);
  }

  function handleTargetLevelChange(nextLevelId: number) {
    setTargetLevelId(nextLevelId);
    const subs = levels.find((l) => l.id === nextLevelId)?.subLevels ?? [];
    setTargetSubLevelId(subs[0]?.id ?? 0);
  }

  async function handleMoveSelected() {
    if (!manageSub || selectedChars.length === 0 || !targetSubLevelId || moving) return;
    setMoving(true);
    const res = await fetch("/api/admin/sublevels/assign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        characters: selectedChars,
        targetSubLevelId,
      }),
    });
    setMoving(false);
    if (res.ok) {
      const data = (await res.json()) as { updatedCount: number };
      showToast(`${data.updatedCount} kanji berhasil dipindahkan.`, "success");
      setSelectedChars([]);
      void loadSubKanjis(manageSub);
      void fetchLevels();
    } else {
      const err = (await res.json()) as { error?: string };
      showToast(err.error || "Gagal memindahkan kanji.", "error");
    }
  }

  async function handleSearchPull(q: string) {
    setPullQuery(q);
    const trimmed = q.trim();
    if (!trimmed) {
      setPullResults([]);
      return;
    }
    setSearchingPull(true);
    const params = new URLSearchParams({ level: "all", q: trimmed, page: "1", limit: "20" });
    const res = await fetch(`/api/admin/kanji?${params.toString()}`);
    if (res.ok) {
      const data = (await res.json()) as { kanjis: KanjiSummaryItem[] };
      setPullResults(data.kanjis);
    }
    setSearchingPull(false);
  }

  async function handlePullIntoCurrent(char: string) {
    if (!manageSub || moving) return;
    setMoving(true);
    const res = await fetch("/api/admin/sublevels/assign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        characters: [char],
        targetSubLevelId: manageSub.id,
      }),
    });
    setMoving(false);
    if (res.ok) {
      showToast(`${char} dipindahkan ke Sub-Level #${manageSub.number}.`, "success");
      void loadSubKanjis(manageSub);
      void fetchLevels();
      if (pullQuery.trim()) void handleSearchPull(pullQuery);
    } else {
      const err = (await res.json()) as { error?: string };
      showToast(err.error || "Gagal memindahkan kanji.", "error");
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text-main">Level &amp; Sub-Level</h1>
          <p className="text-xs sm:text-sm text-text-muted mt-1">
            Kelola struktur JLPT Level, tema Sub-Level, dan pengelompokan Kanji berdasarkan behaviour.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateSub}
          disabled={!activeLevel}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#800020] hover:bg-[#660019] text-white rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
        >
          <Plus size={17} /> Tambah Sub-Level
        </button>
      </div>

      {/* Level Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {levels.map((lvl) => {
          const active = lvl.id === activeLevel?.id;
          return (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setActiveLevelId(lvl.id)}
              className={`shrink-0 px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                active
                  ? "bg-[#800020] text-white border-[#800020] shadow-sm"
                  : "bg-surface border-border-color text-text-muted hover:text-text-main"
              }`}
            >
              <span>{lvl.label}</span>
              <span className={`px-2 py-0.5 rounded-full text-[11px] ${active ? "bg-white/20 text-white" : "bg-card-muted text-text-subtle"}`}>
                {lvl._count.subLevels} Sub · {lvl._count.kanjis}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Level Banner */}
      {activeLevel && (
        <div className="bg-surface border border-border-color rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 flex-wrap shadow-sm">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-lg bg-[#800020]/10 text-[#800020] dark:text-[#F28482] text-xs font-extrabold">
                {activeLevel.label} (ID: {activeLevel.id})
              </span>
              <h2 className="text-lg font-bold text-text-main">
                {activeLevel.title_id || activeLevel.title}
              </h2>
              {activeLevel.title_id && activeLevel.title !== activeLevel.title_id && (
                <span className="text-xs text-text-subtle">({activeLevel.title})</span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-text-muted mt-1">
              {activeLevel.description_id || activeLevel.description || "Belum ada deskripsi."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditLevel({ ...activeLevel })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border-color bg-surface hover:bg-card-muted text-xs font-bold text-text-main cursor-pointer"
          >
            <Edit3 size={14} /> Edit Info Level
          </button>
        </div>
      )}

      {/* SubLevels List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-surface rounded-2xl border border-border-color p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-5 w-36 rounded bg-card-muted/70" />
                <div className="h-6 w-16 rounded-full bg-card-muted/50" />
              </div>
              <div className="h-4 w-48 rounded bg-card-muted/40" />
            </div>
          ))}
        </div>
      ) : !activeLevel || activeLevel.subLevels.length === 0 ? (
        <div className="bg-surface rounded-2xl border border-dashed border-border-color p-8 text-center text-sm text-text-muted">
          Belum ada Sub-Level di level ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {activeLevel.subLevels.map((sub) => (
            <div
              key={sub.id}
              className="bg-surface border border-border-color rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-sm hover:border-primary/40 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#800020]/10 text-[#800020] dark:text-[#F28482] font-extrabold text-sm flex items-center justify-center shrink-0">
                    {sub.number}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm sm:text-base text-text-main truncate">
                      {sub.title_id || sub.title}
                    </h3>
                    {sub.title_id && sub.title !== sub.title_id && (
                      <p className="text-[11px] text-text-subtle truncate">{sub.title}</p>
                    )}
                    {(sub.description_id || sub.description) && (
                      <p className="text-xs text-text-muted mt-1 line-clamp-2">
                        {sub.description_id || sub.description}
                      </p>
                    )}
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-card-muted text-xs font-bold text-text-main">
                  {sub._count.kanjis} Kanji
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-border-color/60 flex-wrap">
                <button
                  type="button"
                  onClick={() => openManageKanji(sub)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Users size={14} /> Kelompokkan Kanji
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEditSub(sub)}
                    className="p-2 text-[#800020] dark:text-[#F28482] hover:bg-[#800020]/10 rounded-lg transition-colors cursor-pointer"
                    aria-label={`Edit Sub-Level ${sub.number}`}
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteSub(sub)}
                    disabled={sub._count.kanjis > 0}
                    title={sub._count.kanjis > 0 ? "Pindahkan semua kanji terlebih dahulu" : "Hapus Sub-Level"}
                    className="p-2 text-error hover:bg-error/10 rounded-lg transition-colors disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                    aria-label={`Hapus Sub-Level ${sub.number}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Level Modal */}
      {editLevel && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={saveLevelEdit} className="bg-surface rounded-2xl border border-border-color shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-4 bg-[#800020] text-white flex items-center justify-between">
              <h2 className="font-bold">Edit Level {editLevel.label}</h2>
              <button type="button" onClick={() => setEditLevel(null)} className="p-1 rounded-lg hover:bg-white/15">
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1">Label</label>
                  <input
                    type="text"
                    required
                    value={editLevel.label}
                    onChange={(e) => setEditLevel({ ...editLevel, label: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1">Urutan</label>
                  <input
                    type="number"
                    value={editLevel.sortOrder}
                    onChange={(e) => setEditLevel({ ...editLevel, sortOrder: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Judul (ID)</label>
                <input
                  type="text"
                  value={editLevel.title_id ?? ""}
                  onChange={(e) => setEditLevel({ ...editLevel, title_id: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Title (EN)</label>
                <input
                  type="text"
                  required
                  value={editLevel.title}
                  onChange={(e) => setEditLevel({ ...editLevel, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Deskripsi (ID)</label>
                <input
                  type="text"
                  value={editLevel.description_id ?? ""}
                  onChange={(e) => setEditLevel({ ...editLevel, description_id: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Description (EN)</label>
                <input
                  type="text"
                  value={editLevel.description ?? ""}
                  onChange={(e) => setEditLevel({ ...editLevel, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                />
              </div>
            </div>
            <div className="p-4 border-t border-border-color flex justify-end gap-2 bg-card-muted/20">
              <button type="button" onClick={() => setEditLevel(null)} className="px-4 py-2 rounded-xl text-sm font-semibold text-text-muted">
                Batal
              </button>
              <button type="submit" disabled={savingLevel} className="px-5 py-2 rounded-xl text-sm font-bold bg-[#800020] text-white disabled:opacity-50">
                {savingLevel ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create / Edit SubLevel Modal */}
      {subModalMode && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={saveSubLevel} className="bg-surface rounded-2xl border border-border-color shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-4 bg-[#800020] text-white flex items-center justify-between">
              <h2 className="font-bold">
                {subModalMode === "edit" ? `Edit Sub-Level #${subForm.number}` : `Tambah Sub-Level (N${subForm.levelId})`}
              </h2>
              <button type="button" onClick={() => setSubModalMode(null)} className="p-1 rounded-lg hover:bg-white/15">
                <X size={18} />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1">Nomor Sub-Level</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={subForm.number}
                    onChange={(e) => setSubForm({ ...subForm, number: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-muted mb-1">Urutan Tampil</label>
                  <input
                    type="number"
                    value={subForm.sortOrder}
                    onChange={(e) => setSubForm({ ...subForm, sortOrder: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Judul Sub-Level (ID)</label>
                <input
                  type="text"
                  required
                  value={subForm.title_id}
                  onChange={(e) => setSubForm({ ...subForm, title_id: e.target.value })}
                  placeholder="Mis. Kata Kerja Gerakan & Alam"
                  className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Sub-Level Title (EN)</label>
                <input
                  type="text"
                  required
                  value={subForm.title}
                  onChange={(e) => setSubForm({ ...subForm, title: e.target.value })}
                  placeholder="e.g. Action Verbs & Nature"
                  className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-text-muted mb-1">Catatan Behaviour / Deskripsi (ID)</label>
                <textarea
                  rows={2}
                  value={subForm.description_id}
                  onChange={(e) => setSubForm({ ...subForm, description_id: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-border-color bg-surface"
                />
              </div>
            </div>
            <div className="p-4 border-t border-border-color flex justify-end gap-2 bg-card-muted/20">
              <button type="button" onClick={() => setSubModalMode(null)} className="px-4 py-2 rounded-xl text-sm font-semibold text-text-muted">
                Batal
              </button>
              <button type="submit" disabled={savingSub} className="px-5 py-2 rounded-xl text-sm font-bold bg-[#800020] text-white disabled:opacity-50">
                {savingSub ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Manage & Bulk Move Kanji Modal */}
      {manageSub && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface rounded-2xl border border-border-color shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-4 sm:p-5 bg-[#800020] text-white flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-bold text-base sm:text-lg truncate">
                  Kelompok Kanji: N{manageSub.levelId} · Sub #{manageSub.number} ({manageSub.title_id || manageSub.title})
                </h2>
                <p className="text-xs text-white/80">Pindahkan kanji keluar atau tarik kanji lain masuk ke kelompok ini.</p>
              </div>
              <button type="button" onClick={() => setManageSub(null)} className="p-1.5 rounded-lg hover:bg-white/15 shrink-0">
                <X size={18} />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-5 text-sm flex-1">
              {/* Pull Kanji from anywhere */}
              <div className="bg-card-muted/30 border border-border-color rounded-2xl p-3.5 space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
                  <Layers size={13} /> Tarik Kanji ke Sub-Level Ini
                </p>
                <div className="relative">
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-subtle" />
                  <input
                    type="text"
                    value={pullQuery}
                    onChange={(e) => void handleSearchPull(e.target.value)}
                    placeholder="Cari karakter, arti, atau keyword kanji..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-border-color bg-surface text-xs sm:text-sm"
                  />
                </div>
                {searchingPull ? (
                  <p className="text-xs text-text-muted">Mencari kanji...</p>
                ) : pullResults.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                    {pullResults.map((k) => {
                      const alreadyHere = k.jlpt === manageSub.levelId && k.subLevel === manageSub.number;
                      return (
                        <div key={k.character} className="flex items-center justify-between gap-2 p-2 rounded-xl bg-surface border border-border-color">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-xl font-bold font-jp">{k.character}</span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate capitalize">
                                {k.meanings_id[0] || k.meanings[0]}
                              </p>
                              <p className="text-[10px] text-text-subtle">N{k.jlpt} · Sub {k.subLevel}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={alreadyHere || moving}
                            onClick={() => void handlePullIntoCurrent(k.character)}
                            className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white text-[11px] font-bold disabled:opacity-40 shrink-0 cursor-pointer"
                          >
                            {alreadyHere ? "Di sini" : "+ Tarik"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </div>

              {/* Current Kanji List with Checkboxes */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                    Kanji di Kelompok Ini ({subKanjis.length})
                  </span>
                  {subKanjis.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedChars(
                          selectedChars.length === subKanjis.length
                            ? []
                            : subKanjis.map((k) => k.character)
                        )
                      }
                      className="text-xs font-bold text-primary hover:underline cursor-pointer"
                    >
                      {selectedChars.length === subKanjis.length ? "Batal Pilih Semua" : "Pilih Semua"}
                    </button>
                  )}
                </div>

                {loadingSubKanjis ? (
                  <p className="text-xs text-text-muted py-4 text-center">Memuat daftar kanji...</p>
                ) : subKanjis.length === 0 ? (
                  <p className="text-xs text-text-subtle py-4 text-center border border-dashed border-border-color rounded-xl">
                    Sub-Level ini kosong. Tarik kanji di atas atau pindahkan dari Sub-Level lain.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
                    {subKanjis.map((k) => {
                      const checked = selectedChars.includes(k.character);
                      return (
                        <label
                          key={k.character}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                            checked ? "bg-primary/10 border-primary" : "bg-card-muted/20 border-border-color hover:border-primary/40"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setSelectedChars((prev) =>
                                prev.includes(k.character)
                                  ? prev.filter((c) => c !== k.character)
                                  : [...prev, k.character]
                              )
                            }
                            className="accent-[#800020]"
                          />
                          <span className="text-2xl font-bold font-jp shrink-0">{k.character}</span>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate capitalize">
                              {k.meanings_id[0] || k.meanings[0]}
                            </p>
                            {(k.keyword_id || k.keyword) && (
                              <p className="text-[10px] text-text-subtle truncate">{k.keyword_id || k.keyword}</p>
                            )}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Bulk Move Target Bar */}
              {selectedChars.length > 0 && (
                <div className="bg-[#800020]/5 border border-[#800020]/25 rounded-2xl p-3.5 space-y-2.5">
                  <p className="text-xs font-bold text-[#800020] dark:text-[#F28482] flex items-center gap-1.5">
                    <ArrowRightLeft size={14} /> Pindahkan {selectedChars.length} Kanji Terpilih ke:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <select
                      value={targetLevelId}
                      onChange={(e) => handleTargetLevelChange(Number(e.target.value))}
                      className="px-3 py-2 rounded-xl border border-border-color bg-surface text-xs font-semibold"
                    >
                      {levels.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.label} — {l.title_id || l.title}
                        </option>
                      ))}
                    </select>
                    <select
                      value={targetSubLevelId}
                      onChange={(e) => setTargetSubLevelId(Number(e.target.value))}
                      className="px-3 py-2 rounded-xl border border-border-color bg-surface text-xs font-semibold sm:col-span-2"
                    >
                      {targetLevelSubs.map((s) => (
                        <option key={s.id} value={s.id}>
                          Sub {s.number} — {s.title_id || s.title} ({s._count.kanjis})
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    disabled={moving || !targetSubLevelId || targetSubLevelId === manageSub.id}
                    onClick={() => void handleMoveSelected()}
                    className="w-full py-2 rounded-xl bg-[#800020] hover:bg-[#660019] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    {moving ? "Memindahkan..." : `Pindahkan ${selectedChars.length} Kanji`}
                  </button>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-border-color flex justify-end bg-card-muted/20">
              <button type="button" onClick={() => setManageSub(null)} className="px-4 py-2 rounded-xl text-sm font-semibold text-text-muted hover:bg-card-muted">
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
