export default function ArticleLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Carregando matéria"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8"
    >
      <div className="mx-auto max-w-reading space-y-4">
        <div className="h-4 w-32 rounded skeleton-box" />
        <div className="h-6 w-24 rounded-md skeleton-box" />
        <div className="h-10 w-full rounded-lg skeleton-box" />
        <div className="h-10 w-4/5 rounded-lg skeleton-box" />
        <div className="h-5 w-full rounded skeleton-box" />
        <div className="h-14 w-full rounded-xl skeleton-box" />
      </div>

      <div className="mx-auto max-w-4xl aspect-video rounded-2xl skeleton-box" />

      <div className="mx-auto max-w-reading space-y-4">
        <div className="h-4 w-full rounded skeleton-box" />
        <div className="h-4 w-11/12 rounded skeleton-box" />
        <div className="h-4 w-full rounded skeleton-box" />
        <div className="h-4 w-4/5 rounded skeleton-box" />
        <div className="h-32 w-full rounded-xl skeleton-box my-6" />
        <div className="h-4 w-full rounded skeleton-box" />
        <div className="h-4 w-5/6 rounded skeleton-box" />
      </div>
    </div>
  );
}
