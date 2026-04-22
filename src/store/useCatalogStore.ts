import { create } from 'zustand';
import { PRODUCTS } from '../data/products';
import type { Product } from '../data/products';

interface CatalogState {
  searchQuery: string;
  currentPage: number;
  itemsPerPage: number;
  filteredProducts: Product[];
  totalPages: number;

  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
}

const getFilteredProducts = (query: string) => {
  // Keep search forgiving so users can find items by name or code quickly.
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return PRODUCTS;
  }

  return PRODUCTS.filter((p) =>
    `${p.name} ${p.code}`.toLowerCase().includes(normalized)
  );
};

export const useCatalogStore = create<CatalogState>((set, get) => ({
  searchQuery: '',
  currentPage: 1,
  itemsPerPage: 6,
  filteredProducts: PRODUCTS,
  totalPages: Math.ceil(PRODUCTS.length / 6),

  setSearchQuery: (query) => {
    const filteredProducts = getFilteredProducts(query);
    const { itemsPerPage } = get();

    set({
      searchQuery: query,
      currentPage: 1,
      filteredProducts,
      totalPages: Math.ceil(filteredProducts.length / itemsPerPage),
    });
  },

  setCurrentPage: (page) => {
    // Clamp page so Prev/Next clicks never push us out of valid bounds.
    const { totalPages } = get();
    const maxPage = totalPages > 0 ? totalPages : 1;
    const nextPage = Math.min(Math.max(page, 1), maxPage);

    set({ currentPage: nextPage });
  },
}));