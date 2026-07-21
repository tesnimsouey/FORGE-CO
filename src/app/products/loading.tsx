export default function LoadingProducts() {
  return (
    <div className="flex-1 bg-charcoal">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="h-3 w-32 animate-pulse rounded bg-ash/10" />
        <div className="mt-4 h-9 w-56 animate-pulse rounded bg-ash/10" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-48 animate-pulse rounded-sm border border-ash/10 bg-ash/5"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
