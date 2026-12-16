export default function DokkaiLoading() {
  return (
    <div className="max-w-3xl mx-auto pb-28 animate-pulse">
      <div className="mb-5">
        <div className="h-9 w-40 rounded-full bg-card-muted/60 border border-border-color/50 mb-4" />
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-card-muted/70 shrink-0" />
          <div className="space-y-2">
            <div className="h-7 w-56 rounded-xl bg-card-muted/70" />
            <div className="h-4 w-44 rounded-lg bg-card-muted/40" />
          </div>
        </div>
      </div>

      {/* Search & status tabs */}
      <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <div className="h-10 flex-1 rounded-2xl bg-surface border border-border-color/70" />
        <div className="h-10 w-full sm:w-52 rounded-2xl bg-card-muted/60" />
      </div>

      {/* Kind chips */}
      <div className="flex items-center gap-2 pb-2 mb-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-8 w-20 rounded-full bg-card-muted/60 shrink-0" />
        ))}
      </div>

      {/* Count summary + Per page limit */}
      <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
        <div className="h-4 w-36 rounded bg-card-muted/50" />
        <div className="h-8 w-44 rounded-xl bg-card-muted/50" />
      </div>

      {/* 1/2-column Passage grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="bg-surface rounded-2xl border border-border-color/70 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-5 w-20 rounded-md bg-card-muted/70" />
              <div className="h-4 w-12 rounded-md bg-card-muted/50" />
            </div>
            <div className="h-5 w-3/4 rounded-lg bg-card-muted/70" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-full rounded bg-card-muted/40" />
              <div className="h-3.5 w-2/3 rounded bg-card-muted/40" />
            </div>
            <div className="pt-2 border-t border-border-color/40 flex items-center justify-between">
              <div className="h-3.5 w-24 rounded bg-card-muted/50" />
              <div className="h-3.5 w-8 rounded bg-card-muted/40" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
