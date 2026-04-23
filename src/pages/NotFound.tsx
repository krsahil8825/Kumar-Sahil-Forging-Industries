import { motion } from "motion/react";
import { Link } from "react-router-dom";
import SEO from "@/src/components/SEO";
import HeroSectionManufacturingImage from "@/src/assets/images/home/HeroSectionManufacturingImage.jpg";
import OptimizedImage from "@/src/components/OptimizedImage";

export default function NotFound() {
    return (
        <div className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-primary">
            <SEO
                title="Page Not Found"
                description="The page you are looking for is unavailable. Continue exploring precision forging solutions at Kumar Sahil Forging Industries."
                path="/404"
                noIndex
                keywords={["404", "page not found", "forging website navigation"]}
            />

            <div className="absolute inset-0 z-0">
                <OptimizedImage
                    src={HeroSectionManufacturingImage}
                    alt="Forging facility background"
                    priority
                    className="w-full h-full object-cover opacity-20 grayscale"
                />
                <div className="absolute inset-0 bg-linear-to-br from-primary via-primary/95 to-primary-container" />
                <div className="absolute inset-0 industrial-grid opacity-20" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    className="max-w-3xl"
                >
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-label uppercase tracking-[0.24em] text-on-primary-container">
                        Error 404
                    </span>

                    <h1 className="mt-5 text-white text-5xl sm:text-6xl lg:text-7xl font-black leading-none tracking-tighter">
                        This route is not forged yet.
                    </h1>

                    <p className="mt-5 text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl">
                        The page you requested could not be located. Use the links below to return to key sections and continue exploring our precision manufacturing capabilities.
                    </p>

                    <div className="mt-9 flex flex-col sm:flex-row gap-4">
                        <Link
                            to="/"
                            className="inline-flex justify-center items-center bg-white text-primary px-8 py-4 font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-surface transition-all active:scale-95"
                        >
                            Back to Home
                        </Link>

                        <Link
                            to="/products"
                            className="inline-flex justify-center items-center border border-white/50 text-white px-8 py-4 font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-white/10 transition-all active:scale-95"
                        >
                            View Products
                        </Link>

                        <Link
                            to="/contact"
                            className="inline-flex justify-center items-center border border-white/30 text-white/85 px-8 py-4 font-bold uppercase tracking-widest text-xs sm:text-sm hover:text-white hover:border-white/60 hover:bg-white/8 transition-all active:scale-95"
                        >
                            Contact Team
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
