export default function KanaLoading() {
  return (
    <div className="px-4 py-6 animate-pulse">
      <div className="h-8 w-24 rounded-xl bg-card-muted/70 mb-2" />
      <div className="h-4 w-40 rounded-lg bg-card-muted/40 mb-6" />

      {/* Segmented tabs */}
      <div className="h-10 max-w-xs mx-auto rounded-xl bg-card-muted/60 mb-6" />

      {/* 5-column Kana grid */}
      <div className="grid grid-cols-5 gap-2 md:gap-4">
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="aspect-square rounded-xl bg-surface border border-border-color/70" />
        ))}
      </div>
    </div>
  );
}
