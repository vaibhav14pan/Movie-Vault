import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalResults?: number;
  maxPages?: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ currentPage, totalPages, totalResults, maxPages = 100, onPageChange }: PaginationProps) {
  // Limit total pages to maxPages
  const limitedTotalPages = Math.min(totalPages, maxPages);

  // Calculate page range to show
  const getPageRange = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(limitedTotalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, "...");
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < limitedTotalPages - 1) {
      rangeWithDots.push("...", limitedTotalPages);
    } else if (limitedTotalPages > 1) {
      rangeWithDots.push(limitedTotalPages);
    }

    return rangeWithDots;
  };

  const pageRange = getPageRange();

  const handlePageChange = (newPage: number) => {
    const validPage = Math.max(1, Math.min(newPage, limitedTotalPages));
    onPageChange(validPage);
  };

  if (limitedTotalPages <= 1) return null;

  return (
    <div className="flex flex-col items-center gap-5 py-8">
      {/* Page info */}
      <div className="text-sm text-zinc-500 text-center">
        <div>
          Page <span className="font-medium text-zinc-300">{currentPage}</span> of {limitedTotalPages.toLocaleString()}
          {totalResults && <span className="text-zinc-600"> · {totalResults.toLocaleString()} results</span>}
        </div>
        {totalPages > maxPages && <div className="text-xs text-zinc-600 mt-1">First {maxPages} pages only</div>}
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-zinc-400 bg-zinc-800/80 border border-zinc-700 rounded-xl hover:bg-zinc-700 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Prev
        </button>

        <div className="flex items-center gap-1">
          {pageRange.map((pageNum, index) => (
            <button
              key={index}
              onClick={() => (typeof pageNum === "number" ? handlePageChange(pageNum) : null)}
              disabled={typeof pageNum !== "number"}
              className={`min-w-[2.25rem] h-9 px-2 text-sm font-medium rounded-xl transition-colors ${
                pageNum === currentPage
                  ? "text-white bg-amber-500 border border-amber-500 shadow-lg shadow-amber-500/25"
                  : typeof pageNum === "number"
                  ? "text-zinc-300 bg-zinc-800/80 border border-zinc-700 hover:bg-zinc-700 hover:text-white"
                  : "text-zinc-600 bg-transparent border border-transparent cursor-default"
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage >= limitedTotalPages}
          className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-zinc-400 bg-zinc-800/80 border border-zinc-700 rounded-xl hover:bg-zinc-700 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Quick jump */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-zinc-500">Go to</span>
        <input
          type="number"
          min={1}
          max={limitedTotalPages}
          value={currentPage}
          onChange={(e) => {
            const v = e.target.value;
            const newPage = parseInt(v, 10);
            if (!isNaN(newPage) && newPage >= 1 && newPage <= limitedTotalPages) handlePageChange(newPage);
          }}
          className="w-14 px-2 py-1.5 text-center text-white bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 text-sm"
        />
        <span className="text-zinc-500">/ {limitedTotalPages}</span>
      </div>
    </div>
  );
}
