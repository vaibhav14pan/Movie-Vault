import { useState, useEffect } from "react";
import { safeLocalStorage } from "../utils/storage";

interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  runtime: number;
  budget: number;
  revenue: number;
  status: string;
  tagline: string;
  original_language: string;
  genres: { id: number; name: string }[];
}

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Only run on client after mount
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || typeof window === "undefined") return;

    const loadWatchlist = () => {
      try {
        const stored = JSON.parse(safeLocalStorage.getItem("movieWatchlist") || "[]");
        setWatchlist(stored);
      } catch (error) {
        console.error("Error loading watchlist:", error);
        setWatchlist([]);
      }
    };

    loadWatchlist();
    window.addEventListener("watchlistUpdated", loadWatchlist);
    return () => window.removeEventListener("watchlistUpdated", loadWatchlist);
  }, [isMounted]);

  const addToWatchlist = (movie: Movie) => {
    if (!isMounted || typeof window === "undefined") return;
    try {
      const currentWatchlist = JSON.parse(safeLocalStorage.getItem("movieWatchlist") || "[]");
      const updatedWatchlist = [...currentWatchlist, movie];
      safeLocalStorage.setItem("movieWatchlist", JSON.stringify(updatedWatchlist));
      setWatchlist(updatedWatchlist);
      window.dispatchEvent(new CustomEvent("watchlistUpdated"));
    } catch (error) {
      console.error("Error adding to watchlist:", error);
    }
  };

  const removeFromWatchlist = (movieId: number) => {
    if (!isMounted || typeof window === "undefined") return;
    try {
      const currentWatchlist = JSON.parse(safeLocalStorage.getItem("movieWatchlist") || "[]");
      const updatedWatchlist = currentWatchlist.filter((item: Movie) => item.id !== movieId);
      safeLocalStorage.setItem("movieWatchlist", JSON.stringify(updatedWatchlist));
      setWatchlist(updatedWatchlist);
      window.dispatchEvent(new CustomEvent("watchlistUpdated"));
    } catch (error) {
      console.error("Error removing from watchlist:", error);
    }
  };

  const toggleWatchlist = (movie: Movie) => {
    const isInWatchlist = watchlist.some((item) => item.id === movie.id);
    if (isInWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const isInWatchlist = (movieId: number) => {
    return watchlist.some((item) => item.id === movieId);
  };

  const getWatchlistCount = () => watchlist.length;

  const clearWatchlist = () => {
    if (!isMounted || typeof window === "undefined") return;
    try {
      safeLocalStorage.setItem("movieWatchlist", JSON.stringify([]));
      setWatchlist([]);
      window.dispatchEvent(new CustomEvent("watchlistUpdated"));
    } catch (error) {
      console.error("Error clearing watchlist:", error);
    }
  };

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    toggleWatchlist,
    isInWatchlist,
    getWatchlistCount,
    clearWatchlist,
  };
};
