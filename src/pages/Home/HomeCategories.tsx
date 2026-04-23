import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import industrialComponentsImage from "@/src/assets/images/home/industrial-components.jpg";
import customFabricationImage from "@/src/assets/images/home/custom-fabrication.jpg";
import { CTA_LINKS, PRODUCT_LINKS } from "@/src/config/nav-links";
import OptimizedImage from "@/src/components/OptimizedImage";

export default function HomeCategories() {
    return (
        <section className="py-16 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:justify-between sm:items-end mb-10 sm:mb-14 lg:mb-16">
                <div>
                    <span className="font-label text-primary uppercase text-sm block mb-2 tracking-widest">Portfolio</span>
                    <h2 className="text-primary">Precision Categories</h2>
                </div>
                <Link
                    to={PRODUCT_LINKS.path}
                    className="font-bold text-primary inline-flex items-center gap-2 hover:underline group w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                >
                    View All Parts <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-4 sm:gap-6 h-auto md:md:h-160">
                <div className="md:col-span-8 md:row-span-1 relative group overflow-hidden border border-outline-variant min-h-85 sm:min-h-105 md:min-h-0">
                    <OptimizedImage
                        src={industrialComponentsImage}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        alt="Industrial Components"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-primary/90 to-transparent" />
                    <div className="absolute bottom-0 p-6 sm:p-8 lg:p-10">
                        <h3 className="text-white mb-3">Industrial Components</h3>
                        <p className="text-white/70 max-w-md mb-5 sm:mb-6 text-sm sm:text-base">
                            High-tolerance mechanical parts for heavy machinery, aerospace, and automotive assembly lines.
                        </p>
                        <Link
                            to={PRODUCT_LINKS.path}
                            className="inline-flex items-center bg-white text-primary px-6 sm:px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        >
                            Explore Specs
                        </Link>
                    </div>
                </div>

                <div className="md:col-span-4 md:row-span-1 relative group overflow-hidden border border-outline-variant min-h-70 sm:min-h-80 md:min-h-0">
                    <OptimizedImage
                        src={customFabricationImage}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        alt="Custom Fabrication"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-primary/90 to-transparent" />
                    <div className="absolute bottom-0 p-6 sm:p-8 lg:p-10">
                        <h3 className="text-white mb-2 text-lg sm:text-xl">Custom Fabrication</h3>
                        <Link
                            to={CTA_LINKS.path}
                            className="text-white font-bold inline-flex items-center gap-2 group/btn text-xs uppercase tracking-widest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        >
                            Get Quote <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                <div className="md:col-span-4 md:row-span-1 relative group overflow-hidden border border-outline-variant bg-surface-container min-h-65 sm:min-h-75 md:min-h-0">
                    <div className="absolute inset-0 industrial-grid opacity-10" />
                    <div className="relative h-full p-6 sm:p-8 lg:p-10 flex flex-col justify-end">
                        <h3 className="text-primary mb-3 text-xl">Machinery Parts</h3>
                        <p className="text-on-surface-variant text-sm mb-4 sm:mb-5">
                            OEM-grade replacements and specialized gears for high-precision systems.
                        </p>
                        <Link
                            to={PRODUCT_LINKS.path}
                            className="text-primary font-bold text-xs uppercase tracking-widest inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
                        >
                            Explore <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>

                <div className="md:col-span-8 md:row-span-1 bg-primary p-6 sm:p-8 lg:p-10 flex items-center justify-between border border-outline-variant industrial-grid min-h-65 sm:min-h-75 md:min-h-0">
                    <div className="max-w-md">
                        <h3 className="text-white mb-4">Can't find what you need?</h3>
                        <p className="text-white/70 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                            Our engineering team specializes in reverse engineering and custom CAD-to-Part manufacturing services.
                        </p>
                        <Link
                            to={CTA_LINKS.path}
                            className="inline-flex items-center bg-white text-primary px-7 sm:px-10 py-3 sm:py-4 font-bold uppercase tracking-widest text-xs hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        >
                            Speak to an Engineer
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
