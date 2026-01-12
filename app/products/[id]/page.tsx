import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchProductById } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { FavoritesButton } from "@/components/FavoritesButton";
import { ErrorDisplay } from "@/components/ErrorDisplay";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const productId = parseInt(id, 10);

  if (isNaN(productId)) {
    notFound();
  }

  try {
    const product = await fetchProductById(productId);

    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <Link
            href="/"
            className="mb-6 inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <svg
              className="mr-2 h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Products
          </Link>

          <div className="mx-auto max-w-4xl">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white shadow-lg dark:bg-gray-800">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute right-4 top-4">
                  <FavoritesButton productId={product.id} size="lg" />
                </div>
              </div>

              <div className="flex flex-col">
                <div className="mb-4">
                  <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {product.category}
                  </span>
                </div>

                <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-100 md:text-4xl">
                  {product.title}
                </h1>

                <div className="mb-6 flex items-center gap-4">
                  <p className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                    {formatPrice(product.price)}
                  </p>
                  <div className="flex items-center gap-1">
                    <svg
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {product.rating.rate} ({product.rating.count} reviews)
                    </span>
                  </div>
                </div>

                <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                  <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Description
                  </h2>
                  <p className="leading-relaxed text-gray-700 dark:text-gray-300">
                    {product.description}
                  </p>
                </div>

                <div className="mt-auto">
                  <button
                    className="w-full rounded-lg bg-blue-600 px-6 py-3 text-lg font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600"
                    aria-label="Add to cart"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <Link
            href="/"
            className="mb-6 inline-flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <svg
              className="mr-2 h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Products
          </Link>
          <ErrorDisplay
            message={
              error instanceof Error
                ? error.message
                : "Failed to load product details"
            }
          />
        </div>
      </div>
    );
  }
}
