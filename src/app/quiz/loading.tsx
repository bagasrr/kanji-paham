export default function QuizHubLoading() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-32 animate-pulse">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-card-muted/70 shrink-0" />
          <div className="space-y-2">
            <div className="h-7 w-56 rounded-xl bg-card-muted/70" />
            <div className="h-4 w-72 max-w-full rounded-lg bg-card-muted/40" />
          </div>
        </div>
        <div className="mt-4 h-12 w-full rounded-2xl bg-primary/10 border border-primary/15" />
      </div>

      {/* Exercise modes: Dokkai & Contextual Vocab */}
      <div className="mb-8">
        <div className="h-3.5 w-48 rounded bg-card-muted/60 mb-3" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[1, 2].map((i) => (
            <div key={i} className="rounded-2xl border-2 border-border-color bg-surface p-5 flex items-center justify-between gap-3">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <div className="h-5 w-24 rounded-lg bg-card-muted/70" />
                  <div className="h-4 w-16 rounded bg-card-muted/40" />
                </div>
                <div className="h-5 w-44 rounded-lg bg-card-muted/70" />
                <div className="h-3.5 w-full rounded bg-card-muted/40" />
              </div>
              <div className="w-9 h-9 rounded-full bg-card-muted/60 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Info chips */}
      <div className="flex items-center gap-2 mb-4">
        <div className="h-8 w-24 rounded-full bg-surface border border-border-color" />
        <div className="h-8 w-24 rounded-full bg-surface border border-border-color" />
      </div>

      {/* 5 JLPT level cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="rounded-2xl border-2 border-border-color bg-surface p-5 space-y-3">
            <div className="h-6 w-12 rounded-lg bg-card-muted/70" />
            <div className="h-5 w-28 rounded-lg bg-card-muted/70" />
            <div className="h-3.5 w-40 rounded bg-card-muted/40" />
            <div className="pt-2 flex items-center justify-between">
              <div className="h-4 w-20 rounded bg-card-muted/50" />
              <div className="w-6 h-6 rounded-full bg-card-muted/50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
