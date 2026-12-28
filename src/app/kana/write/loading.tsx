export default function KanaWriteLoading() {
  return (
    <div className="px-4 py-6 space-y-6 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-5 w-32 rounded-lg bg-card-muted/50" />
        <div className="h-8 w-28 rounded-xl bg-card-muted/50" />
      </div>

      <div className="space-y-2">
        <div className="h-7 w-52 rounded-xl bg-card-muted/70" />
        <div className="h-4 w-72 max-w-full rounded-lg bg-card-muted/40" />
      </div>

      <div className="h-11 rounded-xl bg-card-muted/60" />

      <div className="bg-surface border border-border-color rounded-3xl p-5 space-y-4">
        <div className="aspect-square w-full max-w-[340px] mx-auto rounded-3xl bg-card-muted/40" />
        <div className="flex justify-center gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-9 w-20 rounded-xl bg-card-muted/50" />
          ))}
        </div>
      </div>
    </div>
  )
}
