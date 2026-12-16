export default function RadicalDetailLoading() {
  return (
    <div className="py-2 pb-28 animate-pulse">
      {/* Sticky header matching RadicalKanjiGrid */}
      <div className="pt-3 pb-4 border-b border-border-color mb-6 -mx-4 px-4 md:mx-0 md:px-0">
        <div className="h-5 w-40 rounded-lg bg-card-muted/60 mb-3" />
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-card-muted/70 shrink-0" />
          <div className="space-y-2">
            <div className="h-7 w-48 rounded-xl bg-card-muted/70" />
            <div className="h-4 w-56 rounded-lg bg-card-muted/40" />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-3 pb-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-7 w-16 rounded-full bg-card-muted/60 shrink-0" />
          ))}
        </div>
      </div>

      {/* 2/3/4-column Kanji grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="rounded-2xl sm:rounded-3xl border border-border-color bg-surface p-5 flex flex-col items-center gap-3">
            <div className="h-4 w-10 rounded-full bg-card-muted/60 self-start" />
            <div className="w-16 h-16 rounded-2xl bg-card-muted/70" />
            <div className="h-4 w-3/4 rounded bg-card-muted/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
