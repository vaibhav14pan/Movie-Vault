"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronRight, Film, Star, Calendar, TrendingUp, Home as HomeIcon, Zap } from "lucide-react";
import { useGetMovieGenresQuery } from "../../store/api/tmdbApi";

const categories = [
  { id: null, label: "Home", icon: HomeIcon, endpoint: "trending" },
  { id: "trending", label: "Trending", icon: Zap, endpoint: "trending" },
  { id: "popular", label: "Popular", icon: Star, endpoint: "popular" },
  { id: "top_rated", label: "Top Rated", icon: TrendingUp, endpoint: "top_rated" },
  { id: "now_playing", label: "Now Playing", icon: Film, endpoint: "now_playing" },
  { id: "upcoming", label: "Upcoming", icon: Calendar, endpoint: "upcoming" },
];

const genres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Sci-Fi" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
];

export default function Sidebar({ selectedCategory, selectedGenre, onCategorySelect, onGenreSelect }) {
  const router = useRouter();
  const [isGenresExpanded, setIsGenresExpanded] = useState(false);

  useGetMovieGenresQuery();

  const handleCategoryClick = (categoryId) => {
    if (categoryId === null) {
      // Home button - clear all parameters
      router.push("/");
    } else {
      onCategorySelect(categoryId);
    }
  };

  const handleGenreClick = (genreId) => {
    onGenreSelect(genreId);
  };

  const toggleGenres = () => {
    setIsGenresExpanded(!isGenresExpanded);
  };

  return (
    <div className="h-full flex flex-col bg-zinc-950/95 backdrop-blur-md text-white border-r border-white/5">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 p-4 sm:p-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 ring-1 ring-amber-400/20">
            <span className="text-white font-bold text-xl">M</span>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight">Movie Vault</h2>
            <p className="text-[11px] sm:text-xs text-zinc-500 uppercase tracking-wider mt-0.5">Discover</p>
          </div>
        </div>
      </div>

      {/* Navigation - Scrollable */}
      <div className="flex-1 overflow-y-auto">
        <nav className="p-3 sm:p-4 space-y-6">
          {/* Categories */}
          <div>
            <h3 className="text-[11px] font-semibold text-zinc-500 uppercase tracking-widest mb-2 px-3">Categories</h3>
            <ul className="space-y-0.5">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive = selectedCategory === category.id;

                return (
                  <li key={category.id || "home"}>
                    <button
                      suppressHydrationWarning
                      onClick={() => handleCategoryClick(category.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 ${
                        isActive
                          ? "bg-amber-500/20 text-amber-400 font-medium border border-amber-500/30"
                          : "text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent"
                      }`}
                    >
                      <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-amber-400" : ""}`} />
                      <span className="text-sm truncate">{category.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Genres */}
          <div>
            <button
              suppressHydrationWarning
              onClick={toggleGenres}
              className="w-full flex items-center justify-between text-[11px] font-semibold text-zinc-500 uppercase tracking-widest mb-2 px-3 hover:text-zinc-400 transition-colors"
            >
              <span>Genres</span>
              {isGenresExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>

            {isGenresExpanded && (
              <ul className="space-y-0.5">
                {genres.map((genre) => {
                  const isActive = selectedGenre === genre.id;

                  return (
                    <li key={genre.id}>
                      <button
                        suppressHydrationWarning
                        onClick={() => handleGenreClick(genre.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all duration-200 ${
                          isActive
                            ? "bg-amber-500/15 text-amber-400 font-medium border border-amber-500/25"
                            : "text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent"
                        }`}
                      >
                        <span className="truncate">{genre.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </nav>
      </div>

      {/* Footer - Fixed */}
      <div className="flex-shrink-0 p-4 border-t border-white/5">
        <p className="text-[10px] text-zinc-600 text-center uppercase tracking-wider">Powered by TMDB</p>
        <p className="text-[10px] text-zinc-700 text-center mt-0.5">© 2024 Movie Vault</p>
      </div>
    </div>
  );
}
