export function CardSkeleton({ count = 8 }) {
  return (
    <div className="flex gap-3 overflow-hidden">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="h-44 w-32 shrink-0 animate-pulse rounded bg-neutral-800 md:h-56 md:w-40"
        />
      ))}
    </div>
  );
}

export function GridSkeleton({ count = 12 }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="aspect-[2/3] animate-pulse rounded bg-neutral-800" />
      ))}
    </div>
  );
}
