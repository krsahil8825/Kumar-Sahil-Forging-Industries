import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCatalogStore } from '../store/useCatalogStore';

export default function Pagination() {
  const { 
    filteredProducts, 
    currentPage, 
    itemsPerPage, 
    setCurrentPage, 
    nextPage, 
    prevPage 
  } = useCatalogStore();

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (totalPages <= 1) return null;

  const renderPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 || 
        i === totalPages || 
        (i >= currentPage - 1 && i <= currentPage + 1)
      ) {
        pages.push(
          <button
            key={i}
            onClick={() => setCurrentPage(i)}
            className={`w-10 h-10 border transition-all font-label text-sm font-bold
              ${currentPage === i 
                ? 'bg-primary text-on-primary border-primary' 
                : 'border-outline-variant hover:bg-surface-container text-on-surface-variant'}`}
          >
            {i}
          </button>
        );
      } else if (i === currentPage - 2 || i === currentPage + 2) {
        pages.push(<span key={i} className="px-2">...</span>);
      }
    }
    return pages;
  };

  return (
    <div className="flex justify-center items-center gap-2 mt-16">
      <button 
        onClick={prevPage}
        disabled={currentPage === 1}
        className="p-2 border border-outline-variant hover:bg-surface-container transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={20} />
      </button>
      
      {renderPageNumbers()}

      <button 
        onClick={nextPage}
        disabled={currentPage === totalPages}
        className="p-2 border border-outline-variant hover:bg-surface-container transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
