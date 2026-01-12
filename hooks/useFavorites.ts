"use client";

import { useState, useEffect } from "react";
import { getFavorites, toggleFavorite as toggleFavoriteStorage } from "@/lib/favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    setFavorites(getFavorites());

    const handleStorageChange = () => {
      setFavorites(getFavorites());
    };

    // Listen for storage events (from other tabs/windows)
    window.addEventListener("storage", handleStorageChange);
    
    // Custom event for same-tab updates
    window.addEventListener("favoritesUpdated", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("favoritesUpdated", handleStorageChange);
    };
  }, []);

  const toggleFavorite = (productId: number) => {
    toggleFavoriteStorage(productId);
    setFavorites(getFavorites());
    // Dispatch custom event for same-tab updates
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  const isFavorite = (productId: number) => {
    return favorites.includes(productId);
  };

  return { favorites, toggleFavorite, isFavorite };
}
