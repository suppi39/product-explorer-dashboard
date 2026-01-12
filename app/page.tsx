"use client";

import { useState, useEffect, useMemo } from "react";
import { Product, ProductCategory } from "@/types/product";
import { fetchProducts, getUniqueCategories } from "@/lib/api";
import { filterProducts, sortProducts } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";
import { ProductCard } from "@/components/ProductCard";
import { ProductSkeleton } from "@/components/ProductSkeleton";
import { ErrorDisplay } from "@/components/ErrorDisplay";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { FavoritesFilter } from "@/components/FavoritesFilter";
import { SortSelect, SortOption } from "@/components/SortSelect";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("all");
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [sortOption, setSortOption] = useState<SortOption>("default");
  const { favorites } = useFavorites();

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load products");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const categories = useMemo(() => getUniqueCategories(products), [products]);

  const filteredProducts = useMemo(() => {
    let filtered = filterProducts(products, searchQuery, selectedCategory);

    if (showOnlyFavorites) {
      filtered = filtered.filter((product) => favorites.includes(product.id));
    }

    return sortProducts(filtered, sortOption);
  }, [products, searchQuery, selectedCategory, showOnlyFavorites, favorites, sortOption]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-gray-100">
            Product Explorer
          </h1>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <ErrorDisplay
            message={error}
            onRetry={() => window.location.reload()}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold text-gray-900 dark:text-gray-100">
          Product Explorer
        </h1>

        <div className="mb-6 space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            <FavoritesFilter
              showOnlyFavorites={showOnlyFavorites}
              onToggle={() => setShowOnlyFavorites(!showOnlyFavorites)}
              favoritesCount={favorites.length}
            />
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            <SortSelect value={sortOption} onChange={setSortOption} />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <p className="text-lg text-gray-600 dark:text-gray-400">
              {showOnlyFavorites && favorites.length === 0
                ? "You haven't added any favorites yet."
                : "No products found matching your criteria."}
            </p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              Showing {filteredProducts.length} of {products.length} products
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
