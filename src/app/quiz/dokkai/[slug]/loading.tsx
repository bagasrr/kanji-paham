export default function DokkaiDetailLoading() {
  return (
    <div className="max-w-3xl mx-auto pb-28 animate-pulse">
      {/* Top controls */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="h-9 w-36 rounded-full bg-surface border border-border-color" />
        <div className="flex items-center gap-2">
          <div className="h-9 w-14 rounded-full bg-surface border border-border-color" />
          <div className="h-9 w-20 rounded-full bg-surface border border-border-color" />
        </div>
      </div>

      {/* Passage card */}
      <div className="rounded-3xl border border-border-color bg-surface p-5 sm:p-7 mb-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="h-6 w-24 rounded-full bg-card-muted/70" />
          <div className="h-4 w-14 rounded bg-card-muted/40" />
        </div>
        <div className="h-7 w-3/4 rounded-xl bg-card-muted/70" />
        <div className="rounded-2xl bg-card-muted/35 border border-border-color/50 p-4 sm:p-5 space-y-2.5">
          <div className="h-4 w-full rounded bg-card-muted/60" />
          <div className="h-4 w-11/12 rounded bg-card-muted/60" />
          <div className="h-4 w-4/5 rounded bg-card-muted/50" />
          <div className="h-4 w-2/3 rounded bg-card-muted/40" />
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          <div className="h-9 w-32 rounded-xl bg-card-muted/60" />
          <div className="h-9 w-32 rounded-xl bg-card-muted/60" />
          <div className="h-9 w-36 rounded-xl bg-card-muted/50" />
        </div>
      </div>

      {/* Questions list */}
      <div className="space-y-4">
        {[1, 2].map((q) => (
          <div key={q} className="rounded-3xl border border-border-color bg-surface p-5 sm:p-6 space-y-3 shadow-sm">
            <div className="h-5 w-4/5 rounded-lg bg-card-muted/70" />
            <div className="space-y-2 pt-1">
              {[1, 2, 3, 4].map((o) => (
                <div key={o} className="h-12 rounded-2xl bg-card-muted/35 border border-border-color/50" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
