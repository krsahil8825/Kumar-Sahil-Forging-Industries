import { useCatalogStore } from '../store/useCatalogStore';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import { Search, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Products() {
  const { 
    filteredProducts, 
    currentPage, 
    itemsPerPage, 
    searchQuery, 
    setSearchQuery 
  } = useCatalogStore();

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-primary-container text-white py-24 px-8">
        <div className="max-w-[1280px] mx-auto">
          <span className="font-label text-sm text-on-primary-container mb-4 block uppercase tracking-[0.2em]">Precision Engineering</span>
          <h1 className="mb-6 max-w-3xl">Product Catalog</h1>
          <p className="text-xl text-on-primary-container max-w-2xl leading-relaxed">
            Discover our range of forged, machined, and fabricated solutions designed for the most demanding technical environments in the B2B sector.
          </p>
        </div>
      </section>

      {/* Controls */}
      <section className="py-12 px-8 max-w-[1280px] mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <div>
            <h2 className="text-primary mb-2">Technical Inventory</h2>
            <p className="text-on-surface-variant">Browse through {filteredProducts.length} precision-engineered components.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-grow">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search components or codes..."
                className="w-full md:w-80 bg-white border border-outline-variant px-12 py-3 focus:outline-none focus:border-primary transition-colors pr-10"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={20} />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <button className="flex items-center justify-center gap-2 border border-outline text-on-surface px-6 py-3 font-bold uppercase tracking-widest text-xs hover:bg-surface-container-low transition-colors">
              <Filter size={18} />
              Filters
            </button>
          </div>
        </div>

        {/* Grid */}
        {currentProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {currentProducts.map((product) => (
                <div key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-24 text-center border-2 border-dashed border-outline-variant">
            <h3 className="text-outline mb-2">No components found</h3>
            <p className="text-on-surface-variant">Try adjusting your search or filter criteria.</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-6 text-primary font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        <Pagination />
      </section>

      {/* CTA */}
      <section className="bg-surface-container py-24 px-8">
        <div className="max-w-[1280px] mx-auto border border-outline-variant bg-white p-12 flex flex-col lg:flex-row justify-between items-center gap-12 industrial-grid">
          <div>
            <h2 className="text-primary mb-4">Can't find a specific part?</h2>
            <p className="text-on-surface-variant text-lg">Our engineering team specializes in custom forged solutions for unique specifications.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button className="bg-primary text-on-primary px-10 py-5 font-bold uppercase tracking-widest text-sm shadow-lg whitespace-nowrap">
              Consult an Engineer
            </button>
            <button className="border border-outline text-on-surface px-10 py-5 font-bold uppercase tracking-widest text-sm hover:bg-surface-container-low transition-colors whitespace-nowrap">
              Download Catalog
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
