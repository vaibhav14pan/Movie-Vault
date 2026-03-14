"use client";

import { Heart } from "lucide-react";
import { useWatchlist } from "../hooks/useWatchlist";
import { useNavigation } from "../hooks/useNavigation";

export default function WatchlistButton() {
  const { getWatchlistCount } = useWatchlist();
  const { navigateToWatchlist } = useNavigation();
  const watchlistCount = getWatchlistCount();

  return (
    <button
      onClick={navigateToWatchlist}
      className="relative flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-2.5 bg-amber-500/20 hover:bg-amber-500/35 text-amber-400 hover:text-amber-300 border border-amber-500/40 hover:border-amber-400/50 rounded-full transition-all text-sm font-medium"
    >
      <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
      <span className="hidden sm:inline">Watchlist</span>
      {watchlistCount > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 px-1.5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
          {watchlistCount > 99 ? "99+" : watchlistCount}
        </span>
      )}
    </button>
  );
}
