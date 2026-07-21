export default function LoadingProduct() {
  return (
    <div className="flex-1 bg-charcoal">
      <div className="mx-auto grid max-w-5xl gap-12 px-6 py-20 md:grid-cols-2">
        <div className="aspect-square animate-pulse rounded-sm border border-ash/10 bg-iron" />
        <div className="space-y-4">
          <div className="h-3 w-20 animate-pulse rounded bg-ash/10" />
          <div className="h-9 w-64 animate-pulse rounded bg-ash/10" />
          <div className="h-4 w-40 animate-pulse rounded bg-ash/10" />
          <div className="h-20 w-full animate-pulse rounded bg-ash/10" />
        </div>
      </div>
    </div>
  );
}
