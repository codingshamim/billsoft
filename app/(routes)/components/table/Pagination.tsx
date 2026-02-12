"use client";
import { useCallback } from "react";
import NextButton from "./NextButton";
import PreviousButton from "./PreviousButton";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  limit: number;
  onPageChange?: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  limit,
  onPageChange,
}: PaginationProps) {
  const memoizedPageChange = useCallback(
    (page: number) => {
      onPageChange?.(page);
    },
    [onPageChange],
  );
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, totalItems);

  const generatePageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total pages is less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      // Show pages around current page
      const startPage = Math.max(2, currentPage - 1);
      const endPage = Math.min(totalPages - 1, currentPage + 1);

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      memoizedPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      memoizedPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page: number | string) => {
    if (typeof page === "number") {
      memoizedPageChange(page);
    }
  };

  if (totalPages === 0) {
    return null;
  }

  return (
    <div className="bg-gray-50 px-3 md:px-6 py-3 md:py-4 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 gap-3">
      <div className="text-xs md:text-sm text-gray-700">
        Showing <span className="font-semibold">{startItem}</span> to{" "}
        <span className="font-semibold">{endItem}</span> of{" "}
        <span className="font-semibold">{totalItems}</span> results
      </div>
      <div className="flex space-x-1 md:space-x-2">
        <PreviousButton onClick={handlePrevious} disabled={currentPage === 1} />
        {generatePageNumbers().map((page, index) => (
          <button
            key={index}
            onClick={() => handlePageClick(page)}
            disabled={page === "..."}
            className={`px-2 md:px-4 py-1.5 md:py-2 border rounded-lg text-xs md:text-sm font-medium transition-colors ${
              page === currentPage
                ? "border-black bg-black text-white"
                : page === "..."
                  ? "border-gray-300 bg-white text-gray-400 cursor-default"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}
        <NextButton
          onClick={handleNext}
          disabled={currentPage === totalPages}
        />
      </div>
    </div>
  );
}
