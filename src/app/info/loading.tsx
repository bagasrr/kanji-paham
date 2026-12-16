export default function InfoLoading() {
  return (
    <div className="py-4 pb-28 max-w-3xl mx-auto animate-pulse">
      <div className="h-9 w-40 rounded-full bg-surface border border-border-color/70 mb-6" />

      {/* Hero card */}
      <div className="rounded-3xl bg-surface border border-border-color p-8 md:p-10 mb-8 flex flex-col items-center text-center shadow-sm">
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-card-muted/70 mb-4" />
        <div className="h-6 w-32 rounded-full bg-card-muted/60 mb-3" />
        <div className="h-8 w-52 rounded-xl bg-card-muted/70 mb-3" />
        <div className="h-4 w-80 max-w-full rounded-lg bg-card-muted/40" />
      </div>

      {/* Feedback banner */}
      <div className="rounded-2xl bg-surface border border-border-color p-6 md:p-8 mb-8 space-y-3">
        <div className="h-6 w-48 rounded-lg bg-card-muted/70" />
        <div className="h-4 w-full rounded bg-card-muted/40" />
        <div className="h-4 w-3/4 rounded bg-card-muted/40" />
      </div>

      {/* Contact grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <div key={i} className="h-24 rounded-2xl bg-surface border border-border-color/70" />
        ))}
      </div>
    </div>
  );
}
