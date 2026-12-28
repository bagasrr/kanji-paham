export default function KanaQuizLoading() {
  return (
    <div className="px-4 py-6 space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-5 w-32 rounded-lg bg-card-muted/50" />
        <div className="h-8 w-32 rounded-xl bg-card-muted/50" />
      </div>

      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-2xl bg-card-muted/60 shrink-0" />
        <div className="space-y-2 flex-1">
          <div className="h-7 w-36 rounded-xl bg-card-muted/70" />
          <div className="h-4 w-64 max-w-full rounded-lg bg-card-muted/40" />
        </div>
      </div>

      <div className="bg-surface border border-border-color rounded-2xl p-5 space-y-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-3.5 w-28 rounded bg-card-muted/50" />
            <div className="grid grid-cols-3 gap-2">
              <div className="h-10 rounded-xl bg-card-muted/40" />
              <div className="h-10 rounded-xl bg-card-muted/40" />
              <div className="h-10 rounded-xl bg-card-muted/40" />
            </div>
          </div>
        ))}
        <div className="h-12 rounded-xl bg-card-muted/70" />
      </div>
    </div>
  )
}
