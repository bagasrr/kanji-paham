export default function VocabExamLoading() {
  return (
    <div className="max-w-3xl mx-auto pb-28 animate-pulse">
      <div className="h-9 w-40 rounded-full bg-card-muted/60 border border-border-color/50 mb-4" />

      <div className="flex items-center gap-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-card-muted/70 shrink-0" />
        <div className="space-y-2">
          <div className="h-7 w-56 rounded-xl bg-card-muted/70" />
          <div className="h-4 w-64 rounded-lg bg-card-muted/40" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-border-color/70 bg-surface p-5 flex items-center justify-between gap-4 shadow-sm"
          >
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <div className="h-5 w-24 rounded-md bg-card-muted/70" />
                <div className="h-4 w-16 rounded-md bg-card-muted/50" />
              </div>
              <div className="h-5 w-52 rounded-lg bg-card-muted/70" />
              <div className="h-3.5 w-3/4 rounded bg-card-muted/40" />
            </div>
            <div className="w-9 h-9 rounded-full bg-card-muted/50 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
