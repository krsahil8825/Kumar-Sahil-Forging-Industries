import { motion } from "motion/react";
import { FAQ, RESOURCE_CARD } from "@/src/config/support";
import { SITE } from "@/src/config/site-config";
import SEO from "@/src/components/SEO";

import { HelpCircle, PhoneCall } from "lucide-react";

function SupportResources() {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
            {RESOURCE_CARD.map((card, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-white border border-outline-variant rounded-2xl p-6 sm:p-8 group hover:border-primary transition-all duration-300 shadow-sm hover:shadow-xl"
                >
                    <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                        <card.icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-primary mb-3">{card.title}</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{card.desc}</p>
                </motion.div>
            ))}
        </section>
    );
}

function SupportFaq() {
    return (
        <section className="max-w-4xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
                <span className="font-label text-xs uppercase tracking-[0.3em] font-bold text-primary">Technical FAQ</span>
                <h2 className="text-3xl sm:text-4xl font-black text-primary mt-4 tracking-tight">Common support questions</h2>
                <p className="text-on-surface-variant mt-4 max-w-2xl mx-auto leading-relaxed">
                    Quick answers to the questions customers ask most often when placing industrial orders or planning projects.
                </p>
            </div>

            <div className="space-y-4 sm:space-y-5">
                {FAQ.map((faq, i) => (
                    <details
                        key={i}
                        className="group border border-outline-variant bg-white rounded-2xl overflow-hidden shadow-sm"
                    >
                        <summary className="list-none p-5 sm:p-6 cursor-pointer flex justify-between items-center gap-4 hover:bg-surface-container transition-colors">
                            <span className="font-bold text-primary text-left">{faq.q}</span>
                            <HelpCircle className="text-outline group-open:rotate-180 transition-transform shrink-0" size={20} />
                        </summary>
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-on-surface-variant leading-relaxed border-t border-outline-variant bg-surface-container/30">
                            <div className="pt-4">{faq.a}</div>
                        </div>
                    </details>
                ))}
            </div>
        </section>
    );
}

export default function Support() {
    return (
        <div className="flex flex-col min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-24">
            <SEO
                title="Support"
                description="Get technical support for specifications, order tracking, compliance questions, and manufacturing planning from our engineering team."
                path="/support"
                keywords={[
                    "technical support",
                    "manufacturing support",
                    "order support",
                    "engineering assistance",
                    "industrial customer service",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    name: "Support and FAQ",
                    description:
                        "Support resources and frequently asked questions for technical and operational assistance.",
                }}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <section className="relative overflow-hidden rounded-3xl bg-primary text-white shadow-2xl industrial-grid mb-8 sm:mb-12">
                    <div className="absolute inset-0 bg-linear-to-r from-primary via-primary to-primary-container opacity-95" />
                    <div className="relative flex flex-col lg:flex-row justify-between gap-10 lg:gap-12 p-6 sm:p-10 lg:p-12 items-start lg:items-center">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-3 mb-4">
                                <HelpCircle className="text-on-primary-container" size={30} />
                                <span className="font-label text-xs sm:text-sm uppercase tracking-[0.3em] font-black text-on-primary-container">
                                    Maintenance & Support
                                </span>
                            </div>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-5">
                                How can our engineers help you?
                            </h1>
                            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                                Direct help for technical specifications, order tracking, production planning, and
                                compliance-related questions.
                            </p>
                        </div>

                        <a
                            href={`tel:${SITE.phone}`}
                            className="bg-white text-primary px-7 sm:px-10 py-4 sm:py-5 rounded-full font-black uppercase tracking-widest text-xs sm:text-sm hover:bg-surface-container-high transition-all active:scale-95 flex items-center gap-3 shadow-xl"
                        >
                            <PhoneCall size={18} />
                            Connect Live
                        </a>
                    </div>
                </section>

                <div className="space-y-10 sm:space-y-14">
                    <SupportResources />
                    <SupportFaq />
                </div>
            </div>
        </div>
    );
}
