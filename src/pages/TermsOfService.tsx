import { motion } from "motion/react";
import { Gavel, CheckCircle } from "lucide-react";
import { TOS_CONTRACT_NOTICE, TOS_HIGHLIGHTS, TOS_LAST_UPDATED, TOS_SECTIONS } from "@/src/config/terms-of-services";
import SEO from "@/src/components/SEO";

export default function TermsOfService() {
    return (
        <div className="flex flex-col min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-24">
            <SEO
                title="Terms of Service"
                description="Read our terms of service covering order fulfillment, technical obligations, compliance, liabilities, and contractual scope."
                path="/terms-of-service"
                type="article"
                noIndex
                modifiedTime={TOS_LAST_UPDATED}
                keywords={[
                    "terms of service",
                    "manufacturing contract terms",
                    "industrial supply agreement",
                    "service conditions",
                    "legal policy",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "WebPage",
                    name: "Terms of Service",
                    description:
                        "Legal terms governing industrial supply, technical consultation, and contractual responsibilities.",
                }}
            />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-10 sm:mb-14 bg-white border border-outline-variant rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg"
                >
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                        <div className="max-w-3xl">
                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white">
                                    <Gavel size={24} />
                                </div>
                                <span className="font-label text-xs uppercase tracking-widest font-bold text-primary">
                                    Legal Framework
                                </span>
                            </div>
                            <h1 className="text-primary text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-5">
                                Terms of Service
                            </h1>
                            <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed border-l-4 border-primary pl-5 sm:pl-6">
                                Binding Master Services Agreement for industrial supply and technical consultation. Updated:{" "}
                                {TOS_LAST_UPDATED}.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 lg:max-w-xl w-full">
                            {TOS_HIGHLIGHTS.map((item) => (
                                <div key={item.title} className="bg-surface border border-outline-variant rounded-2xl p-4">
                                    <p className="text-[11px] uppercase tracking-[0.18em] font-bold text-on-surface-variant">
                                        {item.title}
                                    </p>
                                    <p className="text-sm text-primary font-semibold mt-2 leading-snug">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                <div className="space-y-5 sm:space-y-6">
                    {TOS_SECTIONS.map((section, index) => (
                        <motion.section
                            key={section.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-80px" }}
                            transition={{ delay: index * 0.06 }}
                            className="bg-white border border-outline-variant rounded-2xl p-6 sm:p-8 shadow-sm"
                        >
                            <h2 className="text-xl sm:text-2xl font-bold text-primary mb-4">
                                {index + 1}. {section.title}
                            </h2>
                            <p className="text-on-surface-variant leading-relaxed text-base sm:text-lg">{section.content}</p>
                        </motion.section>
                    ))}

                    <section className="bg-primary/5 p-6 sm:p-8 border-l-4 border-primary rounded-r-2xl">
                        <h3 className="font-bold text-primary mb-3 flex items-center gap-2 uppercase text-sm tracking-widest">
                            <CheckCircle size={16} /> {TOS_CONTRACT_NOTICE.title}
                        </h3>
                        <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                            {TOS_CONTRACT_NOTICE.content}
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
