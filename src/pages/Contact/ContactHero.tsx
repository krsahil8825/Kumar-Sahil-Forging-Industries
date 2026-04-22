import { motion } from "motion/react";
import contactHeroImage from "@/src/assets/images/contact/contact-hero.jpg";
import OptimizedImage from "@/src/components/OptimizedImage";

export default function ContactHero() {
    return (
        <section className="relative h-100 flex items-center overflow-hidden bg-primary-container">
            <div className="absolute inset-0 z-0">
                <OptimizedImage
                    src={contactHeroImage}
                    className="w-full h-full object-cover opacity-20 grayscale"
                    alt="Contact Hero"
                    priority
                />
                <div className="absolute inset-0 bg-primary/40 industrial-grid opacity-20" />
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
                    <h1 className="text-white mb-6 animate-fade-in">Partner with Precision</h1>
                    <p className="text-xl text-on-primary-container max-w-lg leading-relaxed">
                        Reach out to our engineering team to discuss your industrial specifications and custom forge requirements.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}