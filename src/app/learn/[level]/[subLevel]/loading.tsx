export default function SubLevelLoading() {
  return (
    <div className="py-2 pb-24 relative min-h-screen animate-pulse">
      {/* Sticky header matching SubLevelPage */}
      <div className="pt-4 pb-4 border-b border-border-color mb-8 -mx-4 px-4 md:mx-0 md:px-0">
        <div className="h-5 w-32 rounded-lg bg-card-muted/60 mb-4" />
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="h-8 w-44 rounded-xl bg-card-muted/70" />
            <div className="h-6 w-20 rounded-full bg-card-muted/60" />
          </div>
          <div className="w-full h-2 rounded-full bg-card-muted/60 mt-1" />
        </div>
      </div>

      {/* 2/3/4-column vertical Kanji card grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-3 p-6 rounded-3xl border border-border-color bg-surface shadow-sm"
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-card-muted/70 mt-1" />
            <div className="h-4 w-3/4 rounded-md bg-card-muted/50 mt-2" />
          </div>
        ))}
      </div>

      {/* Floating Quiz FAB placeholder */}
      <div className="fixed bottom-24 md:bottom-10 right-4 md:right-10 h-14 w-36 rounded-full bg-primary/30 border border-primary/20 shadow-lg" />
    </div>
  );
}
