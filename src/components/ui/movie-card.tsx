"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Star, Calendar, Heart, Play } from "lucide-react";
import { Movie } from "@/types/movie";
import { safeLocalStorage } from "../../utils/storage";

interface MovieCardProps {
  movie: Movie;
}

const getImageUrl = (path: string | null, size: string = "w500") => {
  if (!path) return "/placeholder-movie.jpg";
  return `https://image.tmdb.org/t/p/${size}${path}`;
};

const formatReleaseDate = (dateString: string) => {
  if (!dateString) return "Unknown";
  const date = new Date(dateString);
  return date.getFullYear().toString();
};

const trimDescription = (text: string, maxLength: number = 120) => {
  if (!text) return "No description available.";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + "...";
};

export default function MovieCard({ movie }: MovieCardProps) {
  const router = useRouter();
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  // Check if movie is in watchlist
  useEffect(() => {
    try {
      const raw = safeLocalStorage.getItem("movieWatchlist");
      const watchlist = JSON.parse(raw || "[]");
      setIsInWatchlist(watchlist.some((item: Movie) => item.id === movie.id));
    } catch (error) {
      console.error("Error reading watchlist:", error);
    }
  }, [movie.id]);

  const handleCardClick = () => {
    router.push(`/movie/${movie.id}`);
  };

  const handleWatchlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const raw = safeLocalStorage.getItem("movieWatchlist");
      const watchlist = JSON.parse(raw || "[]");
      let updatedWatchlist;

      if (isInWatchlist) {
        updatedWatchlist = watchlist.filter((item: Movie) => item.id !== movie.id);
      } else {
        updatedWatchlist = [...watchlist, movie];
      }

      safeLocalStorage.setItem("movieWatchlist", JSON.stringify(updatedWatchlist));
      setIsInWatchlist(!isInWatchlist);

      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("watchlistUpdated"));
      }
    } catch (error) {
      console.error("Error updating watchlist:", error);
    }
  };

  return (
    <div
      className="group relative bg-zinc-900/60 rounded-2xl overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-amber-500/10 border border-white/5 hover:border-amber-500/20"
      onClick={handleCardClick}
    >
      {/* Movie Poster */}
      <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl">
        {!isImageLoaded && (
          <div className="absolute inset-0 bg-gray-800 animate-pulse flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        <img
          src={getImageUrl(movie.backdrop_path || movie.poster_path, "w780")}
          alt={movie.title}
          className={`w-full h-full object-cover transition-all duration-300 ${
            isImageLoaded ? "opacity-100" : "opacity-0"
          } group-hover:scale-110`}
          onLoad={() => setIsImageLoaded(true)}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/placeholder.png";
          }}
        />

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
          <div className="flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-2.5 border border-white/20">
            <Play className="w-5 h-5 fill-current text-amber-400" />
            <span className="text-sm font-semibold text-white">Watch now</span>
          </div>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-zinc-900/95 backdrop-blur-sm rounded-md px-2.5 py-1 flex items-center gap-1.5 border border-amber-500/30">
          <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
          <span className="text-white text-xs font-bold tabular-nums">{movie.vote_average.toFixed(1)}</span>
        </div>

        {/* Watchlist Button */}
        <button
          onClick={handleWatchlistClick}
          className={`absolute top-3 left-3 p-2 rounded-lg backdrop-blur-sm transition-all duration-200 ${
            isInWatchlist ? "bg-rose-500/95 text-white shadow-lg shadow-rose-500/30" : "bg-zinc-900/80 text-white border border-white/20 hover:bg-rose-500/90 hover:border-rose-400/50"
          }`}
        >
          <Heart className={`w-4 h-4 ${isInWatchlist ? "fill-current" : ""}`} />
        </button>
      </div>

      {/* Movie Info */}
      <div className="p-4 sm:p-5 space-y-3">
        <div className="space-y-1.5">
          <h3 className="text-white font-bold text-lg leading-snug line-clamp-2 group-hover:text-amber-300 transition-colors min-h-[2.75rem]">
            {movie.title}
          </h3>

          <div className="flex items-center justify-between text-xs text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatReleaseDate(movie.release_date)}</span>
            </div>
            <span className="text-zinc-500">{movie.vote_count.toLocaleString()} votes</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-zinc-400 text-sm leading-relaxed line-clamp-2 group-hover:text-zinc-300 transition-colors">
          {trimDescription(movie.overview)}
        </p>

        {/* Action Button */}
        <div className="pt-1">
          <button className="w-full rounded-full bg-amber-500/15 hover:bg-amber-500/30 text-amber-400 hover:text-amber-300 border border-amber-500/40 hover:border-amber-400/60 py-2.5 px-4 text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2">
            <Play className="w-4 h-4" />
            <span>View details</span>
          </button>
        </div>
      </div>
    </div>
  );
}
