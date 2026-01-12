"use client";

interface FavoritesFilterProps {
  showOnlyFavorites: boolean;
  onToggle: () => void;
  favoritesCount: number;
}

export function FavoritesFilter({
  showOnlyFavorites,
  onToggle,
  favoritesCount,
}: FavoritesFilterProps) {
  return (
    <button
      onClick={onToggle}
      className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        showOnlyFavorites
          ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
      }`}
      aria-label={showOnlyFavorites ? "Show all products" : "Show only favorites"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={showOnlyFavorites ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
      <span>Favorites ({favoritesCount})</span>
    </button>
  );
}
