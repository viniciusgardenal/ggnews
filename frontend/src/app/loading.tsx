export default function HomeLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Carregando portal"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-14"
    >
      {/* Pulse Bar Skeleton */}
      <div className="h-10 w-full rounded-xl skeleton-box" />

      {/* Bento Hero + 4 Quick Spotlights Skeleton */}
      <div className="space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 h-[380px] lg:h-[520px] rounded-2xl skeleton-box" />
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2 h-[248px] rounded-2xl skeleton-box" />
            <div className="h-[248px] rounded-2xl skeleton-box" />
            <div className="h-[248px] rounded-2xl skeleton-box" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 rounded-xl skeleton-box" />
          ))}
        </div>
      </div>

      {/* Most Read Ranking Skeleton */}
      <div className="h-[460px] w-full rounded-2xl skeleton-box" />

      {/* News Feed + Sidebar Lists Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-6">
          <div className="h-64 w-full rounded-2xl skeleton-box" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <div className="aspect-video w-full skeleton-box" />
                <div className="p-5 space-y-3">
                  <div className="h-3.5 w-20 rounded skeleton-box" />
                  <div className="h-5 w-full rounded skeleton-box" />
                  <div className="h-4 w-3/4 rounded skeleton-box" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 space-y-6">
          <div className="h-80 rounded-2xl skeleton-box" />
          <div className="h-72 rounded-2xl skeleton-box" />
        </div>
      </div>

      {/* Most Anticipated Games Skeleton */}
      <div className="h-[520px] w-full rounded-2xl skeleton-box" />
    </div>
  );
}
