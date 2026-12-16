export default function ApplySenseiLoading() {
  return (
    <div className="py-4 pb-24 max-w-xl mx-auto animate-pulse">
      <div className="h-9 w-36 rounded-full bg-surface border border-border-color/70 mb-6" />
      <div className="bg-surface rounded-3xl border border-border-color p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="h-7 w-48 rounded-xl bg-card-muted/70" />
        <div className="h-4 w-72 max-w-full rounded bg-card-muted/40" />
        <div className="space-y-4 pt-2">
          <div className="h-12 w-full rounded-2xl bg-card-muted/50" />
          <div className="h-12 w-full rounded-2xl bg-card-muted/50" />
          <div className="h-12 w-full rounded-2xl bg-card-muted/70" />
        </div>
      </div>
    </div>
  );
}
