import { ChevronLeft, ChevronRight } from "lucide-react";
import { memo, useMemo } from "react";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

function getVisiblePages(currentPage: number, totalPages: number) {
    // Keep the page list short so it stays readable on smaller screens.
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage <= 4) {
        return [1, 2, 3, 4, 5, "ellipsis", totalPages] as const;
    }

    if (currentPage >= totalPages - 3) {
        return [1, "ellipsis", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages] as const;
    }

    return [1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", totalPages] as const;
}

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {

    if (totalPages <= 1) return null;

    const pages = useMemo(() => getVisiblePages(currentPage, totalPages), [currentPage, totalPages]);

    return (
        <div className="flex justify-center items-center gap-2 mt-12">
            {/* Prev */}
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 border border-outline-variant disabled:opacity-30"
                aria-label="Previous page"
            >
                <ChevronLeft size={18} />
            </button>

            {/* Pages */}
            {pages.map((page, index) => {
                if (page === "ellipsis") {
                    return (
                        <span key={`ellipsis-${index}`} className="w-9 h-9 inline-flex items-center justify-center text-on-surface-variant">
                            ...
                        </span>
                    );
                }

                return (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        className={`w-9 h-9 text-sm font-bold border ${
                            page === currentPage ? "bg-primary text-on-primary border-primary" : "border-outline-variant"
                        }`}
                        aria-label={`Go to page ${page}`}
                        aria-current={page === currentPage ? "page" : undefined}
                    >
                        {page}
                    </button>
                );
            })}

            {/* Next */}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 border border-outline-variant disabled:opacity-30"
                aria-label="Next page"
            >
                <ChevronRight size={18} />
            </button>
        </div>
    );
}

export default memo(Pagination);
