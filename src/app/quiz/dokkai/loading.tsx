export default function DokkaiLoading() {
  return (
    <div className="max-w-3xl mx-auto pb-28 animate-pulse">
      <div className="mb-5">
        <div className="h-9 w-44 rounded-full bg-card-muted/60 border border-border-color/50 mb-4" />
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-card-muted/70 flex-shrink-0" />
          <div className="space-y-2">
            <div className="h-7 w-52 rounded-xl bg-card-muted/70" />
            <div className="h-4 w-44 rounded-lg bg-card-muted/40" />
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <div className="h-10 flex-1 rounded-2xl bg-card-muted/60" />
        <div className="h-10 w-44 rounded-2xl bg-card-muted/60" />
      </div>

      <div className="flex items-center gap-2 pb-2 mb-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-8 w-20 rounded-full bg-card-muted/60 flex-shrink-0" />
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="bg-surface rounded-2xl border border-border-color/70 p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="h-5 w-16 rounded-md bg-card-muted/70" />
              <div className="h-4 w-12 rounded-md bg-card-muted/50" />
            </div>
            <div className="h-5 w-3/4 rounded-lg bg-card-muted/70" />
            <div className="space-y-1.5">
              <div className="h-3.5 w-full rounded bg-card-muted/40" />
              <div className="h-3.5 w-2/3 rounded bg-card-muted/40" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
