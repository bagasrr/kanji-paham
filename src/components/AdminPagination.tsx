"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DOKKAI_PAGE_SIZES, normalizeDokkaiLimit, normalizeDokkaiPage } from "@/lib/types";

interface AdminPaginationProps {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
  onLimitChange: (nextLimit: number) => void;
}

/**
 * Shared mobile-first pagination bar + per-page limit buttons (10 | 20 | 50) for Admin tables.
 */
export function AdminPagination({
  page,
  limit,
  total,
  totalPages,
  onPageChange,
  onLimitChange,
}: AdminPaginationProps) {
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-text-muted pt-1">
      <div className="flex items-center justify-between sm:justify-start gap-3 flex-wrap">
        <span>
          {total === 0
            ? "0 data"
            : `Menampilkan ${start}–${end} dari ${total} data`}
        </span>

        <div className="flex items-center gap-1.5">
          <span>Per halaman:</span>
          <div
            role="group"
            aria-label="Jumlah data per halaman"
            className="inline-flex items-center gap-1 bg-surface border border-border-color rounded-xl p-0.5"
          >
            {DOKKAI_PAGE_SIZES.map((size) => {
              const active = limit === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onLimitChange(size)}
                  aria-pressed={active}
                  className={`px-2 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                    active ? "bg-[#800020] text-white" : "text-text-muted hover:text-text-main"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between sm:justify-end gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border-color bg-surface text-text-main disabled:opacity-40 font-semibold hover:border-[#800020] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft size={14} />
            <span>Sebelumnya</span>
          </button>
          <span>
            Hal. <strong className="text-text-main">{page}</strong> / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border-color bg-surface text-text-main disabled:opacity-40 font-semibold hover:border-[#800020] cursor-pointer disabled:cursor-not-allowed"
          >
            <span>Berikutnya</span>
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

function buildAdminUrl(
  pathname: string,
  state: { page: number; limit: number; filters: Record<string, string> },
  defaults: Record<string, string>
): string {
  const sp = new URLSearchParams();
  sp.set("page", String(state.page));
  sp.set("limit", String(state.limit));
  for (const [key, val] of Object.entries(state.filters)) {
    const trimmed = val.trim();
    if (trimmed && trimmed !== (defaults[key] ?? "")) {
      sp.set(key, trimmed);
    }
  }
  return `${pathname}?${sp.toString()}`;
}

/**
 * Sync admin list pagination (`page`, `limit`) and optional filters with URL query parameters.
 */
export function useAdminUrlPagination<T extends Record<string, string>>(defaultFilters: T) {
  const [state, setState] = useState<{ page: number; limit: number; filters: T }>({
    page: 1,
    limit: 10,
    filters: defaultFilters,
  });

  const defaultsRef = useRef(defaultFilters);
  const pendingHistoryRef = useRef<"push" | "replace" | null>(null);

  useEffect(() => {
    const readFromLocation = () => {
      const sp = new URLSearchParams(window.location.search);
      const nextFilters = { ...defaultsRef.current };
      for (const key of Object.keys(defaultsRef.current) as (keyof T)[]) {
        const raw = sp.get(String(key));
        if (raw !== null) {
          nextFilters[key] = raw as T[keyof T];
        }
      }
      return {
        page: normalizeDokkaiPage(sp.get("page")),
        limit: normalizeDokkaiLimit(sp.get("limit")),
        filters: nextFilters,
      };
    };

    const initial = readFromLocation();
    const sp = new URLSearchParams(window.location.search);
    if (!sp.has("page") || !sp.has("limit")) {
      window.history.replaceState(
        null,
        "",
        buildAdminUrl(window.location.pathname, initial, defaultsRef.current)
      );
    }

    const rafId = window.requestAnimationFrame(() => {
      pendingHistoryRef.current = null;
      setState(initial);
    });

    const handlePopState = () => {
      pendingHistoryRef.current = null;
      setState(readFromLocation());
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  // Sync URL after commit so Next.js Router never updates during another component's render
  useEffect(() => {
    const mode = pendingHistoryRef.current;
    if (!mode) return;
    pendingHistoryRef.current = null;
    const url = buildAdminUrl(window.location.pathname, state, defaultsRef.current);
    if (mode === "push") {
      window.history.pushState(null, "", url);
    } else {
      window.history.replaceState(null, "", url);
    }
  }, [state]);

  const updateQuery = useCallback(
    (
      updater: Partial<{ page: number; limit: number; filters: Partial<T> }>,
      historyMode: "push" | "replace" = "push"
    ) => {
      pendingHistoryRef.current = historyMode;
      setState((prev) => ({
        page: updater.page ?? prev.page,
        limit: updater.limit ?? prev.limit,
        filters: updater.filters
          ? ({ ...prev.filters, ...updater.filters } as T)
          : prev.filters,
      }));
    },
    []
  );

  return {
    page: state.page,
    limit: state.limit,
    filters: state.filters,
    setPage: (nextPage: number) => updateQuery({ page: Math.max(1, nextPage) }, "push"),
    setLimit: (nextLimit: number) => updateQuery({ page: 1, limit: nextLimit }, "push"),
    setFilter: (key: keyof T, val: string, mode: "push" | "replace" = "push") =>
      updateQuery({ page: 1, filters: { [key]: val } as Partial<T> }, mode),
  };
}
