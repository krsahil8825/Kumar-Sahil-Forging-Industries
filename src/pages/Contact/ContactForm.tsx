import { motion } from "motion/react";
import { Clock, Send } from "lucide-react";
import { CONTACT } from "@/src/config/site-config";

export default function ContactForm() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 bg-white border border-outline-variant overflow-hidden shadow-2xl"
        >
            <div className="bg-surface-container-low px-10 py-6 border-b border-outline-variant">
                <h3 className="text-primary tracking-tight font-bold">Project Specification Form</h3>
            </div>
            <form onSubmit={(event) => event.preventDefault()} className="p-10 space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                            Full Name
                        </label>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                            Company Name
                        </label>
                        <input
                            type="text"
                            placeholder="e.g. ForgeTech Ltd"
                            className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                            Corporate Email
                        </label>
                        <input
                            type="email"
                            placeholder="email@company.com"
                            className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            placeholder="+1 (000) 000-0000"
                            className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                        Product Interest
                    </label>
                    <select
                        defaultValue=""
                        className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium appearance-none cursor-pointer"
                    >
                        <option value="" disabled>
                            Select a product category
                        </option>
                        <option>Industrial Steel Castings</option>
                        <option>Precision Machined Parts</option>
                        <option>Heavy Equipment Assembly</option>
                        <option>Custom Component Engineering</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                        Detailed Requirements
                    </label>
                    <textarea
                        rows={6}
                        placeholder="Please describe your project needs, volume, and deadlines."
                        className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium resize-none"
                    />
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        className="w-full bg-primary text-white py-5 px-8 font-bold uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-4 hover:bg-primary-container active:scale-[0.98] transition-all shadow-xl"
                    >
                        Get a Custom Quote
                        <Send size={18} />
                    </button>
                    <div className="mt-8 flex items-center justify-center gap-2 text-xs text-on-surface-variant opacity-60">
                        <Clock size={14} />
                        <span>{CONTACT.responseTime}</span>
                    </div>
                </div>
            </form>
        </motion.div>
    );
}