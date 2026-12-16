export default function GlobalLoading() {
  return (
    <div className="py-4 max-w-3xl mx-auto pb-24 animate-pulse">
      <div className="mb-8 space-y-2">
        <div className="h-8 w-52 rounded-xl bg-card-muted/70" />
        <div className="h-4 w-72 max-w-full rounded-lg bg-card-muted/40" />
      </div>
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-5 rounded-3xl border border-border-color/70 bg-surface flex items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-2xl bg-card-muted/70 shrink-0" />
              <div className="space-y-2 flex-1 max-w-sm">
                <div className="h-5 w-3/4 rounded-lg bg-card-muted/70" />
                <div className="h-3.5 w-1/2 rounded-md bg-card-muted/40" />
              </div>
            </div>
            <div className="w-9 h-9 rounded-full bg-card-muted/50 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
