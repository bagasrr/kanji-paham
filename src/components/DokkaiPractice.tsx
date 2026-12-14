"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Loader2, Search } from "lucide-react";
import {
  buildDokkaiSlug,
  DOKKAI_DONE_STORAGE_KEY,
  DOKKAI_KIND_LABELS,
  DOKKAI_LAST_LIST_SESSION_KEY,
  DOKKAI_PAGE_SIZES,
  normalizeDokkaiLimit,
  normalizeDokkaiPage,
  normalizeDokkaiStatus,
  pickLocalized,
  type DokkaiPaginatedResult,
  type DokkaiStatusFilter,
} from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";

function buildDokkaiUrl(params: { page: number; limit: number; kind: string; q: string; status: DokkaiStatusFilter }): string {
  const sp = new URLSearchParams();
  sp.set("page", String(params.page));
  sp.set("limit", String(params.limit));
  if (params.kind && params.kind !== "all") sp.set("kind", params.kind);
  if (params.q.trim()) sp.set("q", params.q.trim());
  if (params.status !== "all") sp.set("status", params.status);
  return `/quiz/dokkai?${sp.toString()}`;
}

function getPageWindow(current: number, totalPages: number): (number | "ellipsis")[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);
  if (start > 2) pages.push("ellipsis");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push("ellipsis");
  pages.push(totalPages);
  return pages;
}

interface Props {
  initialData: DokkaiPaginatedResult;
  initialKind: string;
  initialQuery: string;
  initialStatus: DokkaiStatusFilter;
}

export function DokkaiPractice({ initialData, initialKind, initialQuery, initialStatus }: Props) {
  const { lang } = useLanguage();
  const isId = lang === "id";

  const [data, setData] = useState<DokkaiPaginatedResult>(initialData);
  const [kindFilter, setKindFilter] = useState<string>(initialKind);
  const [statusFilter, setStatusFilter] = useState<DokkaiStatusFilter>(initialStatus);
  const [query, setQuery] = useState(initialQuery);
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [loadingPage, setLoadingPage] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const doneIdsRef = useRef<string[]>([]);
  const queryMountedRef = useRef(false);
  const prevInitialDataRef = useRef(initialData);

  useEffect(() => {
    if (prevInitialDataRef.current === initialData) return;
    prevInitialDataRef.current = initialData;
    const rafId = window.requestAnimationFrame(() => {
      setData(initialData);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [initialData]);

  const passages = data.passages;
  const kindCounts = data.kindCounts;

  const fetchPage = useCallback(
    async (
      next: {
        page: number;
        limit: number;
        kind: string;
        q: string;
        status: DokkaiStatusFilter;
      },
      opts?: { historyMode?: "push" | "replace" | "none"; doneIdsOverride?: string[] },
    ) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const historyMode = opts?.historyMode ?? "push";
      const nextUrl = buildDokkaiUrl(next);
      if (historyMode === "push") {
        window.history.pushState(null, "", nextUrl);
      } else if (historyMode === "replace") {
        window.history.replaceState(null, "", nextUrl);
      }

      const apiParams = new URLSearchParams();
      apiParams.set("page", String(next.page));
      apiParams.set("limit", String(next.limit));
      if (next.kind !== "all") apiParams.set("kind", next.kind);
      if (next.q.trim()) apiParams.set("q", next.q.trim());
      if (next.status !== "all") apiParams.set("status", next.status);
      const ids = opts?.doneIdsOverride ?? doneIdsRef.current;
      if (ids.length > 0) apiParams.set("doneIds", ids.join(","));

      setLoadingPage(true);
      try {
        const res = await fetch(`/api/exercises/dokkai?${apiParams.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) return;
        const json = (await res.json()) as DokkaiPaginatedResult;
        setData(json);
        if (json.page !== next.page && historyMode !== "none") {
          window.history.replaceState(null, "", buildDokkaiUrl({ ...next, page: json.page, limit: json.limit }));
        }
      } catch (err) {
        if ((err as { name?: string })?.name !== "AbortError") {
          console.error("[DokkaiPractice] Failed to fetch page:", err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoadingPage(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    let parsedDone: string[] = [];
    try {
      const raw = localStorage.getItem(DOKKAI_DONE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          parsedDone = parsed.filter((x): x is string => typeof x === "string");
        }
      }
    } catch {
      // ignore storage errors
    }

    const mergedDone = Array.from(new Set([...(initialData.doneIds ?? []), ...parsedDone]));
    doneIdsRef.current = mergedDone;

    // Ensure URL immediately reflects page & limit on initial open so it can be bookmarked/saved
    const sp = new URLSearchParams(window.location.search);
    if (!sp.has("page") || !sp.has("limit")) {
      window.history.replaceState(
        null,
        "",
        buildDokkaiUrl({
          page: initialData.page,
          limit: initialData.limit,
          kind: initialKind,
          q: initialQuery,
          status: initialStatus,
        }),
      );
    }

    const hasLocalOnlyDone = parsedDone.some((id) => !(initialData.doneIds ?? []).includes(id));

    const rafId = window.requestAnimationFrame(() => {
      setDoneIds(mergedDone);
      if (initialStatus !== "all" || hasLocalOnlyDone) {
        void fetchPage(
          {
            page: initialData.page,
            limit: initialData.limit,
            kind: initialKind,
            q: initialQuery,
            status: initialStatus,
          },
          { historyMode: "none", doneIdsOverride: mergedDone },
        );
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [fetchPage, initialData.doneIds, initialData.limit, initialData.page, initialKind, initialQuery, initialStatus]);

  useEffect(() => {
    function handlePopState() {
      const sp = new URLSearchParams(window.location.search);
      const nextState = {
        page: normalizeDokkaiPage(sp.get("page")),
        limit: normalizeDokkaiLimit(sp.get("limit")),
        kind: (sp.get("kind") ?? "all").trim() || "all",
        q: (sp.get("q") ?? "").trim(),
        status: normalizeDokkaiStatus(sp.get("status")),
      };
      setKindFilter(nextState.kind);
      setQuery(nextState.q);
      setStatusFilter(nextState.status);
      void fetchPage(nextState, { historyMode: "none" });
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [fetchPage]);

  useEffect(() => {
    if (!queryMountedRef.current) {
      queryMountedRef.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      void fetchPage({ page: 1, limit: data.limit, kind: kindFilter, q: query, status: statusFilter }, { historyMode: "replace" });
    }, 250);
    return () => window.clearTimeout(timer);
    // Only trigger debounced fetch when query text itself changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  function handleKindChange(nextKind: string) {
    setKindFilter(nextKind);
    void fetchPage({ page: 1, limit: data.limit, kind: nextKind, q: query, status: statusFilter }, { historyMode: "push" });
  }

  function handleStatusChange(nextStatus: DokkaiStatusFilter) {
    setStatusFilter(nextStatus);
    void fetchPage({ page: 1, limit: data.limit, kind: kindFilter, q: query, status: nextStatus }, { historyMode: "push" });
  }

  function handleLimitChange(nextLimit: number) {
    if (nextLimit === data.limit) return;
    void fetchPage({ page: 1, limit: nextLimit, kind: kindFilter, q: query, status: statusFilter }, { historyMode: "push" });
  }

  function handlePageChange(nextPage: number) {
    const clamped = Math.max(1, Math.min(data.totalPages, nextPage));
    if (clamped === data.page) return;
    window.scrollTo({ top: 0, behavior: "smooth" });
    void fetchPage({ page: clamped, limit: data.limit, kind: kindFilter, q: query, status: statusFilter }, { historyMode: "push" });
  }

  function saveLastListUrl() {
    try {
      sessionStorage.setItem(
        DOKKAI_LAST_LIST_SESSION_KEY,
        buildDokkaiUrl({ page: data.page, limit: data.limit, kind: kindFilter, q: query, status: statusFilter }),
      );
    } catch {
      // ignore storage errors
    }
  }

  const rangeStart = data.total === 0 ? 0 : (data.page - 1) * data.limit + 1;
  const rangeEnd = Math.min(data.page * data.limit, data.total);
  const pageWindow = getPageWindow(data.page, data.totalPages);

  return (
    <div className="max-w-3xl mx-auto pb-28">
      <div className="mb-5">
        <Link href="/quiz" className="inline-flex items-center gap-2 text-xs sm:text-sm text-text-muted hover:text-primary font-semibold bg-surface px-3.5 py-2 rounded-full border border-border-color shadow-sm mb-4">
          <ArrowLeft size={16} />
          {isId ? "Kembali ke Hub Latihan" : "Back to Practice Hub"}
        </Link>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <BookOpen size={22} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-main">{isId ? "Latihan Dokkai (読解)" : "Dokkai Reading Practice"}</h1>
            <p className="text-xs sm:text-sm text-text-muted">{isId ? `${data.totalAll} wacana bacaan Jepang · ${doneIds.length} selesai` : `${data.totalAll} Japanese reading passages · ${doneIds.length} completed`}</p>
          </div>
        </div>
      </div>

      {/* Search & Status */}
      <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-subtle" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isId ? "Cari judul atau kata Jepang..." : "Search title or Japanese text..."}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-border-color bg-surface text-sm text-text-main placeholder:text-text-subtle focus:outline-none focus:border-primary"
          />
        </div>
        <div className="flex items-center gap-1.5 bg-surface border border-border-color rounded-2xl p-1">
          {(["all", "todo", "done"] as const).map((s) => (
            <button
              key={s}
              onClick={() => handleStatusChange(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${statusFilter === s ? "bg-primary text-white" : "text-text-muted hover:text-text-main"}`}
            >
              {s === "all" ? (isId ? "Semua" : "All") : s === "todo" ? (isId ? "Belum" : "To Do") : isId ? "Selesai" : "Done"}
            </button>
          ))}
        </div>
      </div>

      {/* Category Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-3 scrollbar-thin">
        {(["all", "short", "medium", "info", "long"] as const).map((k) => {
          const label = k === "all" ? (isId ? "Semua" : "All") : isId ? DOKKAI_KIND_LABELS[k].id : DOKKAI_KIND_LABELS[k].en;
          const active = kindFilter === k;
          return (
            <button
              key={k}
              onClick={() => handleKindChange(k)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                active ? "bg-primary text-white border-primary" : "bg-surface border-border-color text-text-muted hover:text-text-main"
              }`}
            >
              {label} ({kindCounts[k] ?? 0})
            </button>
          );
        })}
      </div>

      {/* Summary & Per-Page Limit Buttons */}
      <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
        <div className="flex items-center gap-2 text-xs text-text-muted">
          {loadingPage && <Loader2 size={14} className="animate-spin text-primary" />}
          <span>{data.total === 0 ? (isId ? "0 wacana ditemukan" : "0 passages found") : isId ? `Menampilkan ${rangeStart}–${rangeEnd} dari ${data.total} wacana` : `Showing ${rangeStart}–${rangeEnd} of ${data.total} passages`}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-text-muted">{isId ? "Per halaman:" : "Per page:"}</span>
          <div role="group" aria-label={isId ? "Jumlah konten per halaman" : "Items per page"} className="inline-flex items-center gap-1 bg-surface border border-border-color rounded-xl p-1">
            {DOKKAI_PAGE_SIZES.map((size) => {
              const active = data.limit === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleLimitChange(size)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${active ? "bg-primary text-white shadow-sm" : "text-text-muted hover:text-text-main"}`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Passages Grid */}
      {passages.length === 0 ? (
        <div className="bg-surface rounded-3xl border border-dashed border-border-color p-8 text-center text-sm text-text-muted">{isId ? "Tidak ada wacana yang cocok dengan filter." : "No passages match your filter."}</div>
      ) : (
        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3.5 transition-opacity ${loadingPage ? "opacity-60 pointer-events-none" : "opacity-100"}`}>
          {passages.map((p) => {
            const isDone = doneIds.includes(p.id);
            const kindMeta = DOKKAI_KIND_LABELS[p.kind] ?? {
              id: p.kind,
              en: p.kind,
              badge: "bg-card-muted text-text-muted",
            };
            const snippet = p.snippet;

            return (
              <Link
                key={p.id}
                href={`/quiz/dokkai/${buildDokkaiSlug(p.id, p.title)}`}
                onClick={saveLastListUrl}
                className="group text-left bg-surface rounded-2xl border-2 border-border-color hover:border-primary p-4 transition-all hover:shadow-md active:scale-[0.99] flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${kindMeta.badge}`}>{isId ? kindMeta.id : kindMeta.en}</span>
                    <div className="flex items-center gap-1.5">
                      {isDone && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/15 text-success text-[10px] font-bold">
                          <CheckCircle2 size={12} />
                          {isId ? "Selesai" : "Done"}
                        </span>
                      )}
                      <span className="text-[11px] font-semibold text-text-subtle">
                        {p.questionCount} {isId ? "soal" : "Q"}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-text-main group-hover:text-primary transition-colors line-clamp-1">{pickLocalized(lang, p.title_id, p.title)}</h3>
                  <p className="text-xs text-text-muted mt-1.5 line-clamp-2 leading-relaxed font-jp">{snippet}…</p>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-primary pt-2 border-t border-border-color/50">
                  <span>{isId ? "Baca & Jawab" : "Read & Answer"}</span>
                  <ChevronRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {data.totalPages > 1 && (
        <nav aria-label={isId ? "Navigasi halaman dokkai" : "Dokkai pagination"} className="mt-6 flex items-center justify-between gap-2 flex-wrap bg-surface border border-border-color rounded-2xl p-2.5 shadow-sm">
          <button
            type="button"
            onClick={() => handlePageChange(data.page - 1)}
            disabled={data.page <= 1 || loadingPage}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border border-border-color bg-surface text-text-main hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <ChevronLeft size={15} />
            <span>{isId ? "Sebelumnya" : "Prev"}</span>
          </button>

          <div className="flex items-center gap-1 flex-wrap justify-center">
            {pageWindow.map((item, idx) =>
              item === "ellipsis" ? (
                <span key={`e-${idx}`} className="px-1.5 text-xs text-text-subtle select-none">
                  …
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  onClick={() => handlePageChange(item)}
                  disabled={loadingPage}
                  aria-current={item === data.page ? "page" : undefined}
                  className={`min-w-8 h-8 px-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${item === data.page ? "bg-primary text-white shadow-sm" : "text-text-muted hover:text-text-main hover:bg-card-muted"}`}
                >
                  {item}
                </button>
              ),
            )}
          </div>

          <button
            type="button"
            onClick={() => handlePageChange(data.page + 1)}
            disabled={data.page >= data.totalPages || loadingPage}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border border-border-color bg-surface text-text-main hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <span>{isId ? "Berikutnya" : "Next"}</span>
            <ChevronRight size={15} />
          </button>
        </nav>
      )}
    </div>
  );
}
