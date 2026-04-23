import type { Product } from "@/src/data/products";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { CTA_LINKS } from "@/src/config/nav-links";
import { memo } from "react";
import OptimizedImage from "./OptimizedImage";

function ProductCard({ product }: { product: Product }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group flex flex-col bg-white border border-outline-variant rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
        >
            {/* Image */}
            <div className="relative aspect-4/3 overflow-hidden bg-surface-container">
                <OptimizedImage
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Code badge */}
                <div className="absolute top-3 right-3 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary bg-white/90 backdrop-blur border border-outline-variant rounded-md">
                    {product.code}
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5">
                <span className="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">{product.category}</span>

                <h3 className="text-base sm:text-lg font-bold text-primary line-clamp-2 min-h-10">{product.name}</h3>

                <p className="mt-2 text-sm text-on-surface-variant line-clamp-2 min-h-10">{product.shortDesc}</p>

                <div className="mt-auto pt-5 border-t border-outline-variant flex items-center justify-between">
                    <StockBadge product={product} />

                    <Link
                        to={CTA_LINKS.path}
                        className="px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-primary text-on-primary rounded-md hover:shadow-md active:scale-95 transition"
                    >
                        Request Quote
                    </Link>
                </div>
            </div>
        </motion.article>
    );
}

export default memo(ProductCard);

// Helper component to display stock status
function StockBadge({ product }: { product: Product }) {
    const base = "text-xs font-bold uppercase tracking-wide";

    switch (product.stockStatus) {
        case "in_stock":
            return (
                <span className={`${base} text-green-600`}>{product.stockQty ? `${product.stockQty} Units` : "In Stock"}</span>
            );

        case "low_stock":
            return <span className={`${base} text-amber-600`}>{product.stockQty} Left</span>;

        case "lead_time":
            return <span className={`${base} text-blue-600`}>Lead Time</span>;

        case "custom":
            return <span className={`${base} text-purple-600`}>Custom</span>;

        case "beta":
            return <span className={`${base} text-gray-500`}>Beta</span>;
    }
}
