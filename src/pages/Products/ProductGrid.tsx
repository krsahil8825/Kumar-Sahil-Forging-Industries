import { AnimatePresence } from "motion/react";
import ProductCard from "../../components/ProductCard";
import type { Product } from "../../data/products";

interface ProductGridProps {
    products: Product[];
    onClearFilters: () => void;
}

export default function ProductGrid({ products, onClearFilters }: ProductGridProps) {
    if (!products.length) {
        return (
            <div className="py-20 text-center border-2 border-dashed border-outline-variant">
                <h3 className="text-outline mb-2">No components found</h3>
                <p className="text-on-surface-variant">Try adjusting your search or filter criteria.</p>
                <button onClick={onClearFilters} className="mt-6 text-primary font-bold hover:underline">
                    Clear all filters
                </button>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
            <AnimatePresence mode="popLayout">
                {products.map((product) => (
                    <div key={product.id}>
                        <ProductCard product={product} />
                    </div>
                ))}
            </AnimatePresence>
        </div>
    );
}
