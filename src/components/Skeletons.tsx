/**
 * src/components/Skeletons.tsx
 *
 * Shared, layout-matched skeleton primitives reused by Next.js `loading.tsx`
 * route fallbacks and client-side loading states.
 */

export function KanjiDetailSkeleton({ showCounterPill = false }: { showCounterPill?: boolean }) {
  return (
    <div className={`py-4 ${showCounterPill ? "pb-24" : "pb-20"} animate-pulse`}>
      {/* Top navigation bar */}
      <div className={`mb-6 ${showCounterPill ? "flex items-center justify-between gap-2 flex-wrap" : ""}`}>
        <div className="h-9 w-40 rounded-full bg-card-muted/60 border border-border-color/50" />
        {showCounterPill && <div className="h-7 w-16 rounded-full bg-card-muted/60" />}
      </div>

      {/* Main KanjiCard 2-pane split */}
      <div className="w-full max-w-md md:max-w-5xl mx-auto rounded-3xl border border-border-color bg-surface overflow-hidden shadow-sm md:flex">
        {/* Left Hero */}
        <div className="md:w-2/5 pt-8 pb-8 px-6 border-b md:border-b-0 md:border-r border-border-color/60 flex flex-col items-center gap-5 bg-card-muted/20">
          <div className="flex items-center gap-2">
            <div className="h-6 w-12 rounded-full bg-card-muted/70" />
            <div className="h-6 w-20 rounded-full bg-card-muted/60" />
          </div>
          <div className="w-32 h-32 md:w-36 md:h-36 rounded-3xl bg-card-muted/70" />
          <div className="h-4 w-36 rounded-lg bg-card-muted/50" />
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-card-muted/60 border border-border-color/50" />
        </div>

        {/* Right Details */}
        <div className="md:w-3/5 p-6 space-y-6">
          {/* Meanings */}
          <div className="space-y-2">
            <div className="h-3.5 w-16 rounded bg-card-muted/50" />
            <div className="h-6 w-3/4 rounded-xl bg-card-muted/70" />
          </div>

          {/* Readings 2-col */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-card-muted/40 border border-border-color/50 p-4 space-y-2">
              <div className="h-3 w-16 rounded bg-card-muted/60" />
              <div className="h-5 w-28 rounded-lg bg-card-muted/70" />
            </div>
            <div className="rounded-2xl bg-card-muted/40 border border-border-color/50 p-4 space-y-2">
              <div className="h-3 w-16 rounded bg-card-muted/60" />
              <div className="h-5 w-32 rounded-lg bg-card-muted/70" />
            </div>
          </div>

          {/* Mnemonic */}
          <div className="rounded-2xl bg-card-muted/30 border border-border-color/50 p-4 space-y-2">
            <div className="h-4 w-36 rounded bg-card-muted/70" />
            <div className="h-3.5 w-full rounded bg-card-muted/50" />
            <div className="h-3.5 w-5/6 rounded bg-card-muted/40" />
          </div>

          {/* Vocab list */}
          <div className="space-y-2.5">
            <div className="h-4 w-32 rounded bg-card-muted/60" />
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-14 rounded-2xl bg-card-muted/40 border border-border-color/50" />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Prev/Next navigation */}
      <div className="w-full max-w-md md:max-w-5xl mx-auto mt-6 flex items-center justify-between gap-3">
        <div className="h-11 w-32 rounded-2xl bg-surface border border-border-color/70" />
        <div className="h-11 w-32 rounded-2xl bg-surface border border-border-color/70" />
      </div>
    </div>
  );
}

export function SubLevelQuizSkeleton() {
  return (
    <div className="min-h-[75vh] flex flex-col justify-center max-w-xl mx-auto w-full py-6 pb-28 animate-pulse">
      <div className="h-9 w-36 rounded-full bg-card-muted/60 border border-border-color/50 mb-8" />
      <div className="mb-8 space-y-2">
        <div className="h-8 w-44 rounded-xl bg-card-muted/70" />
        <div className="h-4 w-64 rounded-lg bg-card-muted/40" />
      </div>
      <div className="space-y-4 mb-8">
        {[1, 2].map((i) => (
          <div key={i} className="p-5 rounded-2xl border border-border-color bg-surface flex items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-2xl bg-card-muted/70 shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-5 w-40 rounded-lg bg-card-muted/70" />
                <div className="h-3.5 w-56 rounded-md bg-card-muted/40" />
              </div>
            </div>
            <div className="w-8 h-8 rounded-full bg-card-muted/50 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function QuizSessionSkeleton({
  optionGrid = false,
  hasInstruction = false,
}: {
  optionGrid?: boolean;
  hasInstruction?: boolean;
}) {
  return (
    <div className="max-w-2xl mx-auto py-6 pb-28 animate-pulse">
      {/* Top progress header */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-full bg-surface border border-border-color/70 shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <div className="h-4 w-32 rounded-lg bg-card-muted/70" />
            <div className="h-5 w-14 rounded-full bg-card-muted/60" />
          </div>
          <div className="h-2 w-full rounded-full bg-card-muted/60" />
        </div>
      </div>

      {hasInstruction && <div className="h-12 w-full rounded-2xl bg-card-muted/50 border border-border-color/50 mb-4" />}

      {/* Question Card */}
      <div className="rounded-3xl border border-border-color bg-surface p-6 sm:p-8 mb-5 shadow-sm space-y-4">
        <div className="h-6 w-24 rounded-full bg-card-muted/60" />
        <div className="h-7 w-4/5 rounded-xl bg-card-muted/70" />
        <div className="h-4 w-2/3 rounded-lg bg-card-muted/40" />
      </div>

      {/* Options */}
      <div className={optionGrid ? "grid grid-cols-1 sm:grid-cols-2 gap-3" : "space-y-3"}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-14 rounded-2xl bg-surface border border-border-color/70 px-4 flex items-center gap-3">
            <div className="w-7 h-7 rounded-full bg-card-muted/60 shrink-0" />
            <div className="h-4 w-3/5 rounded bg-card-muted/60" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardSkeleton({ showHero = false, cardCount = 6 }: { showHero?: boolean; cardCount?: number }) {
  return (
    <div className="space-y-6 animate-pulse">
      {showHero ? (
        <>
          <div className="rounded-3xl bg-primary/15 border border-primary/20 p-6 sm:p-8 space-y-3">
            <div className="h-4 w-32 rounded-full bg-card-muted/70" />
            <div className="h-8 w-64 rounded-xl bg-card-muted/80" />
            <div className="h-4 w-80 max-w-full rounded-lg bg-card-muted/50" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: cardCount }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-border-color bg-surface p-5 space-y-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-card-muted/70" />
                  <div className="h-6 w-14 rounded-full bg-card-muted/50" />
                </div>
                <div className="h-5 w-36 rounded-lg bg-card-muted/70" />
                <div className="h-3.5 w-48 max-w-full rounded bg-card-muted/40" />
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="h-7 w-48 rounded-xl bg-card-muted/70" />
              <div className="h-4 w-64 rounded-lg bg-card-muted/40" />
            </div>
            <div className="h-10 w-36 rounded-xl bg-card-muted/60" />
          </div>
          <div className="h-11 w-full rounded-2xl bg-surface border border-border-color/70" />
          <div className="rounded-2xl border border-border-color bg-surface overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="p-4 border-b border-border-color/50 last:border-b-0 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-card-muted/60 shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-4 w-44 rounded bg-card-muted/70" />
                    <div className="h-3 w-64 max-w-full rounded bg-card-muted/40" />
                  </div>
                </div>
                <div className="h-8 w-20 rounded-xl bg-card-muted/50 shrink-0" />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function DashboardPortalSkeleton() {
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row animate-pulse">
      {/* Mobile top bar */}
      <div className="md:hidden h-14 bg-[#800020]/90 px-4 flex items-center justify-between">
        <div className="h-5 w-36 rounded bg-white/25" />
        <div className="w-8 h-8 rounded-lg bg-white/20" />
      </div>

      {/* Desktop sidebar matching DashboardSidebar (w-64) */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-surface border-r border-border-color">
        <div className="p-5 bg-[#800020]/90 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 shrink-0" />
            <div className="space-y-1.5 flex-1">
              <div className="h-2.5 w-24 rounded bg-white/25" />
              <div className="h-4 w-28 rounded bg-white/30" />
            </div>
          </div>
          <div className="h-3 w-36 rounded bg-white/20 pt-2" />
        </div>
        <div className="flex-1 p-4 space-y-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-10 rounded-xl bg-card-muted/55" />
          ))}
        </div>
        <div className="p-4 border-t border-border-color space-y-2">
          <div className="h-10 rounded-xl bg-card-muted/50" />
          <div className="h-9 rounded-xl bg-card-muted/40" />
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:pl-64 min-w-0">
        <div className="max-w-6xl mx-auto p-4 sm:p-6 md:p-8">
          <DashboardSkeleton showHero />
        </div>
      </main>
    </div>
  );
}

export function DashboardTableRowsSkeleton({ cols = 4, rows = 5 }: { cols?: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, rIdx) => (
        <tr key={rIdx} className="animate-pulse border-b border-border-color/50 last:border-b-0">
          {Array.from({ length: cols }).map((__, cIdx) => (
            <td key={cIdx} className="p-4">
              <div className={`h-4 rounded bg-card-muted/${cIdx === 0 ? "70 w-24" : "45 w-32"}`} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
