export default function RadicalsLoading() {
  return (
    <div className="py-2 pb-28 max-w-3xl mx-auto animate-pulse">
      <div className="mb-6">
        <div className="h-9 w-44 rounded-full bg-card-muted/60 border border-border-color/50 mb-4" />
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-card-muted/70 flex-shrink-0" />
          <div className="space-y-2">
            <div className="h-7 w-52 rounded-xl bg-card-muted/70" />
            <div className="h-4 w-64 rounded-lg bg-card-muted/40" />
          </div>
        </div>
      </div>
      <div className="h-10 w-full rounded-2xl bg-card-muted/60 mb-4" />
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        {Array.from({ length: 15 }).map((_, i) => (
          <div key={i} className="h-24 rounded-2xl bg-surface border border-border-color/70" />
        ))}
      </div>
    </div>
  )
}
