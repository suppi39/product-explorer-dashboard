import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-center py-12">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-100">
            404
          </h1>
          <p className="mb-6 text-lg text-gray-600 dark:text-gray-400">
            Product not found
          </p>
          <Link
            href="/"
            className="rounded-lg bg-blue-600 px-6 py-2 text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
          >
            Back to Products
          </Link>
        </div>
      </div>
    </div>
  );
}
