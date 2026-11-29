export default function VocabExamLoading() {
  return (
    <div className="max-w-2xl mx-auto pb-28 animate-pulse">
      <div className="h-9 w-44 rounded-full bg-card-muted/60 border border-border-color/50 mb-4" />
      <div className="h-8 w-64 rounded-xl bg-card-muted/70 mb-2" />
      <div className="h-4 w-48 rounded-lg bg-card-muted/40 mb-6" />
      <div className="bg-surface rounded-3xl border border-border-color/70 p-6 space-y-4">
        <div className="h-10 w-full rounded-2xl bg-card-muted/60" />
        <div className="h-10 w-full rounded-2xl bg-card-muted/50" />
        <div className="h-12 w-full rounded-2xl bg-card-muted/70" />
      </div>
    </div>
  )
}
