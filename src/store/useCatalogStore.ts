import { create } from 'zustand';
import { products, Product } from '../data/products';

interface CatalogState {
  searchQuery: string;
  currentPage: number;
  itemsPerPage: number;
  filteredProducts: Product[];
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
}

export const useCatalogStore = create<CatalogState>((set) => ({
  searchQuery: '',
  currentPage: 1,
  itemsPerPage: 6,
  filteredProducts: products,

  setSearchQuery: (query) => set((state) => {
    const filtered = products.filter((p) => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.code.toLowerCase().includes(query.toLowerCase())
    );
    return { searchQuery: query, filteredProducts: filtered, currentPage: 1 };
  }),

  setCurrentPage: (page) => set({ currentPage: page }),
  
  nextPage: () => set((state) => ({ 
    currentPage: Math.min(state.currentPage + 1, Math.ceil(state.filteredProducts.length / state.itemsPerPage)) 
  })),
  
  prevPage: () => set((state) => ({ 
    currentPage: Math.max(state.currentPage - 1, 1) 
  })),
}));
