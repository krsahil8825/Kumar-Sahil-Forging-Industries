import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import OptimizedImage from "@/src/components/OptimizedImage";

type ExpertiseCardProps = {
    title: string;
    desc: string;
    image: string;
};

export function ExpertiseCard({ title, desc, image }: ExpertiseCardProps) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="bg-white border border-outline-variant overflow-hidden group shadow-sm hover:shadow-2xl transition-all duration-500"
        >
            <div className="h-56 overflow-hidden relative">
                <OptimizedImage
                    src={image}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    alt={title}
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors" />
            </div>
            <div className="p-10">
                <h4 className="text-xl font-bold text-primary mb-3">{title}</h4>
                <p className="text-sm text-on-surface-variant mb-8 leading-relaxed">{desc}</p>
                <button className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group/link">
                    Learn More <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    );
}
