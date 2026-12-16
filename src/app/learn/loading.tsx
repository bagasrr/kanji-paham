export default function LearnLoading() {
  return (
    <div className="py-2 pb-10 animate-pulse">
      {/* Centered header */}
      <div className="mb-10 flex flex-col items-center text-center">
        <div className="h-9 w-64 rounded-2xl bg-card-muted/70 mb-3" />
        <div className="h-4 w-72 max-w-full rounded-lg bg-card-muted/40" />
      </div>

      {/* Radical browser entry card */}
      <div className="max-w-2xl mx-auto mb-6">
        <div className="p-5 rounded-3xl border-2 border-primary/20 bg-surface flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-card-muted/70 shrink-0" />
            <div className="space-y-2 flex-1">
              <div className="h-4 w-24 rounded-full bg-card-muted/60" />
              <div className="h-5 w-48 rounded-lg bg-card-muted/70" />
              <div className="h-3.5 w-64 max-w-full rounded bg-card-muted/40" />
            </div>
          </div>
          <div className="w-9 h-9 rounded-full bg-card-muted/60 shrink-0" />
        </div>
      </div>

      {/* 5 JLPT level cards */}
      <div className="space-y-6 max-w-2xl mx-auto">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="flex flex-col md:flex-row md:items-center bg-surface border border-border-color rounded-3xl overflow-hidden shadow-sm"
          >
            <div className="w-full md:w-36 py-6 md:py-10 flex flex-col items-center justify-center bg-card-muted/35 border-b md:border-b-0 md:border-r border-border-color/50 gap-2">
              <div className="h-9 w-14 rounded-xl bg-card-muted/70" />
              <div className="h-3 w-16 rounded bg-card-muted/50" />
            </div>
            <div className="flex-1 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 flex-1">
                <div className="h-6 w-48 rounded-lg bg-card-muted/70" />
                <div className="h-4 w-24 rounded bg-card-muted/40" />
              </div>
              <div className="h-10 w-36 rounded-full bg-card-muted/60 shrink-0" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
