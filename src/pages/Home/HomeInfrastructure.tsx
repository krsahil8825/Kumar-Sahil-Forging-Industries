import { motion } from "motion/react";
import { FEATURES } from "@/src/config/features";

export default function HomeInfrastructure() {
    return (
        <section className="bg-surface-container-low py-24">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <span className="font-label text-primary uppercase text-sm block mb-2 tracking-widest">Infrastructure</span>
                    <h2 className="text-primary">Engineered for Reliability</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {FEATURES.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-10 border border-outline-variant hover:border-primary transition-all duration-300"
                        >
                            <div className="w-12 h-12 bg-primary flex items-center justify-center mb-8">
                                <feature.icon className="text-white" size={24} />
                            </div>
                            <h4 className="text-lg font-bold mb-4">{feature.title}</h4>
                            <p className="text-on-surface-variant text-sm leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
