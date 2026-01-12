import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { FavoritesButton } from "./FavoritesButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900">
      <Link href={`/products/${product.id}`} className="flex flex-col flex-1">
        <div className="relative aspect-square w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4 transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="flex flex-1 flex-col p-4">
          <div className="mb-2">
            <span className="inline-block rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {product.category}
            </span>
          </div>
          <h3 className="mb-2 line-clamp-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
            {product.title}
          </h3>
          <p className="mt-auto text-lg font-bold text-gray-900 dark:text-gray-100">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
      <div className="absolute right-2 top-2 z-10">
        <FavoritesButton productId={product.id} />
      </div>
    </div>
  );
}
