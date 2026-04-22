import { motion } from "motion/react";
import { Award } from "lucide-react";
import { ISO_CERTIFICATIONS } from "@/src/config/ISOCertifications";
import SEO from "@/src/components/SEO";

import { CERTIFICATION_BUNDLE_PATH } from "@/src/config/static-files";

export default function ISOCertifications() {
    return (
        <div className="flex flex-col min-h-screen pt-24 pb-24">
            <SEO
                title="ISO Certifications"
                description="View our third-party certified quality and compliance standards with downloadable documentation for vendor qualification workflows."
                path="/iso-certifications"
                keywords={[
                    "ISO certifications",
                    "manufacturing certifications",
                    "quality compliance",
                    "vendor qualification documents",
                    "industrial standards",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "WebPage",
                    name: "ISO Certifications",
                    description: "Certification portfolio and verification resources for quality and compliance standards.",
                }}
            />
            <div className="max-w-250 mx-auto px-8 w-full">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 bg-primary flex items-center justify-center text-white rounded-full shadow-2xl">
                            <Award size={32} />
                        </div>
                    </div>
                    <h1 className="text-primary text-3xl md:text-5xl font-black mb-4 uppercase tracking-tighter">Accreditations</h1>
                    <p className="text-on-surface-variant max-w-xl mx-auto text-lg">
                        Third-party certified standards that define our commitment to engineering integrity.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {ISO_CERTIFICATIONS.map((cert, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white border border-outline-variant p-8 relative flex flex-col hover:border-primary transition-colors cursor-default"
                        >
                            <cert.icon className="text-primary mb-6" size={32} />
                            <h2 className="text-2xl font-bold text-primary mb-1">{cert.title}</h2>
                            <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold mb-4">
                                {cert.subtitle}
                            </p>
                            <p className="text-sm text-on-surface-variant leading-relaxed mb-8 grow">{cert.desc}</p>

                            <div className="pt-6 border-t border-outline-variant flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <span className="text-on-surface-variant">Expires: {cert.expiry}</span>
                                <span className="text-white bg-primary px-2 py-1">{cert.status}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-20 rounded-3xl border border-outline-variant bg-surface-container px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12 industrial-grid"
                >
                    <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                        <h3 className="text-balance text-primary text-2xl font-bold mb-4 sm:text-3xl">
                            Need Verification Documents?
                        </h3>
                        <p className="max-w-xl text-pretty text-on-surface-variant mb-8 sm:mb-10">
                            Download the full PDF certification packages for our US, EU, and Asian facilities to include in your
                            vendor qualification files.
                        </p>
                        <a
                            href={CERTIFICATION_BUNDLE_PATH}
                            download
                            className="inline-flex w-full max-w-sm items-center justify-center rounded-full bg-primary px-6 py-4 text-center text-xs font-bold uppercase tracking-[0.2em] text-white shadow-xl transition-all hover:bg-primary-container active:scale-95 sm:px-10"
                        >
                            Download Certification Bundle
                        </a>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
