"use client";

import { useState, useEffect } from "react";
import { useFavorites } from "@/hooks/useFavorites";

interface FavoritesButtonProps {
  productId: number;
  size?: "sm" | "md" | "lg";
}

export function FavoritesButton({ productId, size = "md" }: FavoritesButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(productId);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(productId);
  };

  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  return (
    <button
      onClick={handleToggle}
      className={`${sizeClasses[size]} rounded-full bg-white/90 p-1.5 shadow-md transition-all hover:bg-white hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800/90 dark:hover:bg-gray-800`}
      aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={favorited ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        className={`h-full w-full ${
          favorited
            ? "text-red-500"
            : "text-gray-600 dark:text-gray-400"
        }`}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
        />
      </svg>
    </button>
  );
}
