import { motion } from "motion/react";
import aboutHeroImage from "@/src/assets/images/about/about-hero.jpg";
import { SITE, BRAND, ABOUT } from "@/src/config/site-config";
import OptimizedImage from "@/src/components/OptimizedImage";

export function AboutHero() {
    return (
        <section className="relative min-h-[70vh] md:min-h-[85vh] lg:min-h-screen flex items-center overflow-hidden bg-primary-container">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <OptimizedImage
                    src={aboutHeroImage}
                    alt={`${SITE.name} manufacturing facility`}
                    priority
                    className="w-full h-full object-cover grayscale opacity-40"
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
                    {/* Tagline */}
                    <span className="inline-flex items-center rounded-full border border-white/35 bg-white/10 px-3 sm:px-4 py-1 text-[10px] sm:text-xs text-on-primary-container uppercase tracking-[0.18em] sm:tracking-[0.22em]">
                        {BRAND.tagline}
                    </span>

                    {/* Heading */}
                    <h1 className="text-white mt-4 mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight">
                        About {SITE.name}
                    </h1>

                    {/* Description */}
                    <p className="text-white/80 mb-4 text-sm sm:text-base md:text-lg lg:text-xl max-w-lg leading-relaxed">
                        {ABOUT.intro}
                    </p>

                    <p className="text-white/60 text-xs sm:text-sm md:text-base max-w-lg leading-relaxed">{ABOUT.operations}</p>
                </motion.div>
            </div>
        </section>
    );
}
