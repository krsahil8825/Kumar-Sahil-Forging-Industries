import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { TRUST_BADGES } from "@/src/config/trust-badges";

export default function HomeTrustBadges() {
    const trackRef = useRef<HTMLDivElement | null>(null);
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const measure = () => {
            if (trackRef.current) {
                const fullWidth = trackRef.current.scrollWidth;
                setWidth(fullWidth / 2);
            }
        };

        // wait for layout
        requestAnimationFrame(measure);

        // optional: update on resize
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, []);

    return (
        <div className="bg-surface-container-low py-8 sm:py-10 border-b border-outline-variant overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                <div className="relative w-full overflow-hidden">
                    <motion.div
                        ref={trackRef}
                        className="flex w-max"
                        animate={{ x: [0, -width] }}
                        transition={{
                            ease: "linear",
                            duration: 25,
                            repeat: Infinity,
                        }}
                    >
                        {[...TRUST_BADGES, ...TRUST_BADGES].map((badge, index) => (
                            <div key={index} className="flex items-center gap-3 shrink-0 opacity-60 px-6">
                                <badge.icon size={28} className="text-primary" />
                                <span className="font-bold text-on-surface text-xs sm:text-sm whitespace-nowrap">
                                    {badge.label}
                                </span>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
