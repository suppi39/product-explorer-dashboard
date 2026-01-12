"use client";

import { ProductCategory } from "@/types/product";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange("all")}
        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
          selectedCategory === "all"
            ? "bg-blue-600 text-white dark:bg-blue-500"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
        }`}
        aria-label="Show all categories"
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category as ProductCategory)}
          className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${
            selectedCategory === category
              ? "bg-blue-600 text-white dark:bg-blue-500"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          }`}
          aria-label={`Filter by ${category}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
