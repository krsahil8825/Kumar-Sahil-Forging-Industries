import { Filter, Search, X } from "lucide-react";
import type { StockStatus } from "../../data/products";

interface ProductFiltersProps {
    searchQuery: string;
    selectedCategory: string;
    selectedStockStatus: StockStatus | "all";
    categories: string[];
    onSearchChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onStockStatusChange: (value: StockStatus | "all") => void;
    onReset: () => void;
}

const stockOptions: Array<{ label: string; value: StockStatus | "all" }> = [
    { label: "All Availability", value: "all" },
    { label: "In Stock", value: "in_stock" },
    { label: "Low Stock", value: "low_stock" },
    { label: "Lead Time", value: "lead_time" },
    { label: "Custom Build", value: "custom" },
    { label: "Beta", value: "beta" },
];

export default function ProductFilters({
    searchQuery,
    selectedCategory,
    selectedStockStatus,
    categories,
    onSearchChange,
    onCategoryChange,
    onStockStatusChange,
    onReset,
}: ProductFiltersProps) {
    const hasActiveFilters = searchQuery.trim() || selectedCategory !== "all" || selectedStockStatus !== "all";

    return (
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr_0.8fr_auto] gap-3 items-stretch">
            <label className="relative block">
                <span className="sr-only">Search products</span>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search components or codes..."
                    className="w-full bg-white border border-outline-variant pl-11 pr-11 py-3 focus:outline-none focus:border-primary transition-colors"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={18} />
                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => onSearchChange("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary"
                        aria-label="Clear search"
                    >
                        <X size={16} />
                    </button>
                )}
            </label>

            <label className="relative block">
                <span className="sr-only">Filter by category</span>
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none" size={18} />
                <select
                    value={selectedCategory}
                    onChange={(event) => onCategoryChange(event.target.value)}
                    className="w-full appearance-none bg-white border border-outline-variant pl-11 pr-4 py-3 focus:outline-none focus:border-primary transition-colors"
                >
                    <option value="all">All Categories</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </label>

            <label className="relative block">
                <span className="sr-only">Filter by stock status</span>
                <select
                    value={selectedStockStatus}
                    onChange={(event) => onStockStatusChange(event.target.value as StockStatus | "all")}
                    className="w-full appearance-none bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                >
                    {stockOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </label>

            <button
                type="button"
                onClick={onReset}
                disabled={!hasActiveFilters}
                className="px-5 py-3 border border-outline-variant text-on-surface font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-surface-container-low transition-colors"
            >
                Reset
            </button>
        </div>
    );
}
