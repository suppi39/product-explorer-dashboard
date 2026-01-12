export function ProductSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="aspect-square w-full animate-pulse bg-gray-200 dark:bg-gray-800"></div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 h-5 w-20 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800"></div>
        <div className="mb-2 h-4 w-full animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
        <div className="mb-2 h-4 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
        <div className="mt-auto h-6 w-24 animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
      </div>
    </div>
  );
}
