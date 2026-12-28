export default function KanaLoading() {
  return (
    <div className="px-4 py-6 space-y-6 animate-pulse">
      <div>
        <div className="h-8 w-24 rounded-xl bg-card-muted/70 mb-2" />
        <div className="h-4 w-72 max-w-full rounded-lg bg-card-muted/40" />
      </div>

      {/* Segmented tabs */}
      <div className="h-11 rounded-xl bg-card-muted/60" />

      {/* Category filter pills */}
      <div className="flex gap-2 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-7 w-24 shrink-0 rounded-full bg-card-muted/50" />
        ))}
      </div>

      {/* Section header + transform toggle */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-5 w-44 rounded-lg bg-card-muted/60" />
        <div className="h-9 w-56 rounded-xl bg-card-muted/50" />
      </div>

      {/* 5-column Kana grid */}
      <div className="grid grid-cols-5 gap-2 md:gap-3">
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="aspect-square rounded-xl bg-surface border border-border-color/70" />
        ))}
      </div>
    </div>
  );
}
