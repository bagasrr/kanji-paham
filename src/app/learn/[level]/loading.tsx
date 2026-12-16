export default function LevelLoading() {
  return (
    <div className="py-2 pb-10 animate-pulse">
      {/* Back pill aligned to parent max-w-3xl */}
      <div className="h-9 w-36 rounded-full bg-surface border border-border-color/60 mb-8" />

      {/* Header */}
      <div className="mb-10 flex flex-col items-center text-center">
        <div className="h-10 w-52 rounded-2xl bg-card-muted/70 mb-3" />
        <div className="h-4 w-60 rounded-xl bg-card-muted/40" />
      </div>

      {/* Sublevel cards list */}
      <div className="space-y-4 max-w-2xl mx-auto">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="p-5 md:p-6 rounded-3xl border border-border-color/70 bg-surface flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-12 h-12 rounded-full bg-card-muted/70 shrink-0" />
              <div className="space-y-2 flex-1 max-w-sm">
                <div className="h-5 w-40 rounded-lg bg-card-muted/70" />
                <div className="h-3.5 w-24 rounded-md bg-card-muted/40" />
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-card-muted/50 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
