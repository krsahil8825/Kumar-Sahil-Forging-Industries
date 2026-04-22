import { Activity, Settings } from "lucide-react";
import industrialRobotImage from "@/src/assets/images/about/industry-robot.png";
import advancedMetallurgyLabImage from "@/src/assets/images/about/advanced-metallurgy-lab.png";
import customFabricationImage from "@/src/assets/images/about/custom-fabrication.jpg";
import OptimizedImage from "@/src/components/OptimizedImage";

export function AboutOperations() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-8 text-center mb-20">
                <h2 className="text-primary mb-4">State-of-the-Art Operations</h2>
                <div className="w-24 h-1 bg-primary mx-auto" />
            </div>

            <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-300 md:h-175">
                <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden border border-outline-variant">
                    <OptimizedImage
                        src={industrialRobotImage}
                        className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                        alt="Robotic Integration"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-0 p-10">
                        <h3 className="text-white mb-2">Robotic Integration</h3>
                        <p className="text-white/60 text-sm italic font-label uppercase text-[10px] tracking-widest">
                            24/7 Automated production for consistent quality
                        </p>
                    </div>
                </div>

                <div className="md:col-span-2 relative group overflow-hidden border border-outline-variant">
                    <OptimizedImage
                        src={advancedMetallurgyLabImage}
                        className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                        alt="Advanced Metallurgy"
                    />
                    <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors" />
                    <div className="absolute inset-0 flex items-end p-8">
                        <div className="bg-white p-6 w-full flex justify-between items-center group-hover:shadow-xl transition-all">
                            <div>
                                <h4 className="text-primary font-bold text-lg mb-1 uppercase tracking-tight">
                                    Advanced Metallurgy
                                </h4>
                                <p className="text-on-surface-variant text-[10px] font-label uppercase tracking-widest font-bold">
                                    Quality Assurance Lab
                                </p>
                            </div>
                            <Activity className="text-primary" />
                        </div>
                    </div>
                </div>

                <div className="relative group overflow-hidden border border-outline-variant">
                    <OptimizedImage
                        src={customFabricationImage}
                        className="w-full h-full object-cover grayscale brightness-50 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                        alt="Heavy Forge"
                    />
                </div>

                <div className="relative group overflow-hidden border border-outline-variant bg-primary-container p-10 flex flex-col justify-center">
                    <div className="absolute inset-0 industrial-grid opacity-20 pointer-events-none" />
                    <Settings className="text-on-primary-container mb-6" size={40} />
                    <h4 className="text-white font-bold mb-3 uppercase tracking-tight">CNC Machining</h4>
                    <p className="text-white/60 text-xs leading-relaxed">
                        5-Axis vertical machining centers for complex geometric profiles and extreme tolerances.
                    </p>
                </div>
            </div>
        </section>
    );
}
