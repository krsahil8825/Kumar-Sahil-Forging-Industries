interface ProductCatalogHeaderProps {
    totalCount: number;
}

export default function ProductCatalogHeader({ totalCount }: ProductCatalogHeaderProps) {
    return (
        <>
            <section className="relative overflow-hidden bg-primary-container text-white py-16 sm:py-20 px-6 sm:px-8">
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.14),transparent_36%)]" />

                <div className="relative max-w-7xl mx-auto">
                    <span className="inline-flex items-center rounded-full border border-white/35 bg-white/10 px-4 py-1.5 font-label text-xs text-on-primary-container uppercase tracking-[0.22em]">
                        Precision Engineering
                    </span>

                    <h1 className="mt-5 mb-4 max-w-3xl text-balance">Product Catalog</h1>

                    <p className="text-base sm:text-lg text-on-primary-container/95 max-w-2xl leading-relaxed">
                        Explore forged steel components built for durability, load performance, and precision fit in demanding industrial applications.
                    </p>
                </div>
            </section>
        </>
    );
}
