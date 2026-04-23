import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { CTA_LINKS, PRODUCT_LINKS } from "@/src/config/nav-links";
import HeroSectionManufacturingImage from "@/src/assets/images/home/HeroSectionManufacturingImage.jpg";
import OptimizedImage from "@/src/components/OptimizedImage";

export default function HomeHero() {
    return (
        <section className="relative min-h-[70vh] md:min-h-[85vh] lg:min-h-screen flex items-center overflow-hidden bg-primary-container">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <OptimizedImage
                    src={HeroSectionManufacturingImage}
                    alt="Hero background"
                    priority
                    className="w-full h-full object-cover opacity-30 grayscale"
                />
                <div className="absolute inset-0 bg-linear-to-r from-primary to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-xl md:max-w-2xl lg:max-w-3xl"
                >
                    {/* Tag */}
                    <span className="inline-flex items-center rounded-full border border-white/35 bg-white/10 px-3 sm:px-4 py-1 text-[10px] sm:text-xs text-on-primary-container uppercase tracking-[0.18em] sm:tracking-[0.22em]">
                        Precision. Durability. Excellence.
                    </span>

                    {/* Heading */}
                    <h1 className="text-white mt-4 mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight">
                        High-Quality Manufacturing Solutions for Global Businesses
                    </h1>

                    {/* Paragraph */}
                    <p className="text-white/80 mb-8 text-sm sm:text-base md:text-lg lg:text-xl max-w-lg leading-relaxed">
                        Forging excellence through advanced precision engineering, scalable production capacities, and
                        ISO-certified quality control since 1984.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            to={PRODUCT_LINKS.path}
                            className="bg-white text-primary px-6 sm:px-8 md:px-10 py-3 sm:py-4 font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-surface-container-high transition-all active:scale-95 shadow-lg text-center"
                        >
                            View Products
                        </Link>

                        <Link
                            to={CTA_LINKS.path}
                            className="border border-white/50 text-white px-6 sm:px-8 md:px-10 py-3 sm:py-4 font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-white/10 transition-all active:scale-95 backdrop-blur-sm text-center"
                        >
                            Request Quote
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
