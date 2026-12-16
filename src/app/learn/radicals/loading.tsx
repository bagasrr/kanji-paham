export default function RadicalsLoading() {
  return (
    <div className="py-2 pb-28 max-w-3xl mx-auto animate-pulse">
      <div className="mb-6">
        <div className="h-9 w-44 rounded-full bg-card-muted/60 border border-border-color/50 mb-4" />
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-card-muted/70 shrink-0" />
          <div className="space-y-2">
            <div className="h-7 w-52 rounded-xl bg-card-muted/70" />
            <div className="h-4 w-64 rounded-lg bg-card-muted/40" />
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div className="h-10 w-full rounded-2xl bg-surface border border-border-color/70 mb-4" />

      {/* Stroke count filter chips */}
      <div className="flex items-center gap-2 overflow-hidden pb-2 mb-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-7 w-16 rounded-full bg-card-muted/60 shrink-0" />
        ))}
      </div>

      {/* 2/3/4-column Radical grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl bg-surface border border-border-color/70 p-4 flex flex-col items-center justify-between gap-2.5 h-36"
          >
            <div className="w-full flex items-center justify-between">
              <div className="h-4 w-8 rounded bg-card-muted/50" />
              <div className="h-4 w-10 rounded bg-card-muted/40" />
            </div>
            <div className="w-12 h-12 rounded-xl bg-card-muted/70" />
            <div className="h-3.5 w-20 rounded bg-card-muted/50" />
          </div>
        ))}
      </div>
    </div>
  );
}
