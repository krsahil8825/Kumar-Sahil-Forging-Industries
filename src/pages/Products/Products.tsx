import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import Pagination from "@/src/components/Pagination";
import { PRODUCTS } from "@/src/data/products";
import type { StockStatus } from "@/src/data/products";
import ProductCatalogHeader from "./ProductCatalogHeader";
import ProductFilters from "./ProductFilters";
import ProductGrid from "./ProductGrid";
import ProductsCta from "./ProductsCta";
import SEO from "@/src/components/SEO";

export default function Products() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedStockStatus, setSelectedStockStatus] = useState<StockStatus | "all">("all");
    const [currentPage, setCurrentPage] = useState(1);
    const deferredSearchQuery = useDeferredValue(searchQuery);

    const itemsPerPage = 6;

    const categories = useMemo(() => Array.from(new Set(PRODUCTS.map((product) => product.category))).sort(), []);

    const filteredProducts = useMemo(() => {
        const normalizedQuery = deferredSearchQuery.trim().toLowerCase();

        return PRODUCTS.filter((product) => {
            const matchesSearch =
                !normalizedQuery ||
                `${product.name} ${product.code} ${product.shortDesc}`.toLowerCase().includes(normalizedQuery);
            const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
            const matchesStock = selectedStockStatus === "all" || product.stockStatus === selectedStockStatus;

            return matchesSearch && matchesCategory && matchesStock;
        });
    }, [deferredSearchQuery, selectedCategory, selectedStockStatus]);

    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    useEffect(() => {
        if (totalPages === 0) {
            if (currentPage !== 1) {
                setCurrentPage(1);
            }
            return;
        }

        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    const updateSearch = useCallback((value: string) => {
        setSearchQuery(value);
        setCurrentPage(1);
    }, []);

    const updateCategory = useCallback((value: string) => {
        setSelectedCategory(value);
        setCurrentPage(1);
    }, []);

    const updateStockStatus = useCallback((value: StockStatus | "all") => {
        setSelectedStockStatus(value);
        setCurrentPage(1);
    }, []);

    const clearFilters = useCallback(() => {
        setSearchQuery("");
        setSelectedCategory("all");
        setSelectedStockStatus("all");
        setCurrentPage(1);
    }, []);

    const handlePageChange = useCallback((page: number) => {
        const nextPage = Math.min(Math.max(page, 1), totalPages || 1);
        setCurrentPage(nextPage);
    }, [totalPages]);

    const currentProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
    }, [currentPage, filteredProducts]);

    return (
        <div className="flex flex-col min-h-screen">
            <SEO
                title="Products"
                description="Explore our catalog of precision forged steel components with technical filtering by category, availability, and application requirements."
                path="/products"
                keywords={[
                    "forged products catalog",
                    "steel components catalog",
                    "industrial parts inventory",
                    "custom forged components",
                    "precision engineering products",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "CollectionPage",
                    name: "Forged Products Catalog",
                    description:
                        "Technical product listing of forged steel components by category, stock status, and engineering requirements.",
                }}
            />
            <ProductCatalogHeader totalCount={filteredProducts.length} />

            {/* Controls */}
            <section className="py-10 sm:py-12 px-6 sm:px-8 max-w-7xl mx-auto w-full space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
                    <div>
                        <h2 className="text-primary mb-2">Technical Inventory</h2>
                        <p className="text-on-surface-variant">
                            Browse through {filteredProducts.length} precision-engineered components.
                        </p>
                    </div>
                </div>

                <ProductFilters
                    searchQuery={searchQuery}
                    selectedCategory={selectedCategory}
                    selectedStockStatus={selectedStockStatus}
                    categories={categories}
                    onSearchChange={updateSearch}
                    onCategoryChange={updateCategory}
                    onStockStatusChange={updateStockStatus}
                    onReset={clearFilters}
                />

                <ProductGrid products={currentProducts} onClearFilters={clearFilters} />

                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
            </section>

            <ProductsCta />
        </div>
    );
}
