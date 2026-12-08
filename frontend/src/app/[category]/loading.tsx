export default function CategoryLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Carregando categoria"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10"
    >
      <div className="h-36 w-full rounded-2xl skeleton-box" />
      <div className="h-72 w-full rounded-2xl skeleton-box" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-line bg-surface"
          >
            <div className="aspect-video w-full skeleton-box" />
            <div className="p-5 space-y-3">
              <div className="h-3.5 w-20 rounded skeleton-box" />
              <div className="h-5 w-full rounded skeleton-box" />
              <div className="h-4 w-2/3 rounded skeleton-box" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
