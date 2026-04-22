import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/src/config/site-config";

export default function ContactStandardsStrip() {
    const trackRef = useRef<HTMLDivElement | null>(null);
    const [width, setWidth] = useState(0);
    const prefersReducedMotion = useReducedMotion();

    useEffect(() => {
        const measure = () => {
            if (trackRef.current) {
                const fullWidth = trackRef.current.scrollWidth;
                setWidth(fullWidth / 2);
            }
        };

        const frame = requestAnimationFrame(measure);
        const observer = new ResizeObserver(measure);

        if (trackRef.current) {
            observer.observe(trackRef.current);
        }

        window.addEventListener("resize", measure);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, []);

    const shouldAnimate = width > 0 && !prefersReducedMotion;
    const duration = Math.max(22, width / 40);

    return (
        <section className="relative overflow-hidden border-y border-outline-variant bg-surface-container-high py-10 sm:py-12">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-linear-to-r from-surface-container-high to-transparent sm:w-16" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-linear-to-l from-surface-container-high to-transparent sm:w-16" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                <div className="relative w-full overflow-hidden pointer-events-none">
                    <motion.div
                        ref={trackRef}
                        className="flex w-max items-center opacity-30 grayscale saturate-0"
                        animate={shouldAnimate ? { x: [0, -width] } : { x: 0 }}
                        transition={{
                            ease: "linear",
                            duration,
                            repeat: shouldAnimate ? Infinity : 0,
                        }}
                    >
                        {[...CONTACT.standards, ...CONTACT.standards].map((standard, index) => (
                            <span
                                key={`${standard}-${index}`}
                                className="shrink-0 px-5 font-black uppercase tracking-[0.3em] text-base sm:px-8 sm:text-lg md:text-xl"
                            >
                                {standard}
                            </span>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}