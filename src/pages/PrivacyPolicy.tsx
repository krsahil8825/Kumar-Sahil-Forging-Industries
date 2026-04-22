import { useState } from "react";
import { motion } from "motion/react";
import { FileText, ShieldCheck, Send, Sparkles } from "lucide-react";
import { SECTIONS, LAST_UPDATED } from "@/src/config/privacy-policy";
import SEO from "@/src/components/SEO";
import { handleComplianceForm } from "@/src/utils/privacyPolicyFormHandler";

function ComplianceRequestForm() {
    const [feedback, setFeedback] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    return (
        <form
            onSubmit={(event) => {
                const result = handleComplianceForm(event);
                if (!result.ok) {
                    setIsSuccess(false);
                    setFeedback(result.message || "Your request could not be submitted. Please try again.");
                    return;
                }

                setIsSuccess(true);
                setFeedback(result.message);
                event.currentTarget.reset();
            }}
            className="bg-white border border-outline-variant overflow-hidden shadow-2xl rounded-2xl"
        >
            <div className="bg-surface-container-low px-6 sm:px-8 py-5 border-b border-outline-variant">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                        <ShieldCheck size={18} />
                    </div>
                    <div>
                        <h3 className="text-primary tracking-tight font-bold">Compliance Request Form</h3>
                        <p className="text-xs text-on-surface-variant mt-1">Simple, secure, and reviewed by the policy team.</p>
                    </div>
                </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm text-on-surface-variant leading-relaxed">
                    Use this form to request policy clarification, retention details, or a secure audit from the data protection
                    team.
                </p>

                <div className="grid grid-cols-1 gap-5">
                    <div className="space-y-2">
                        <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                            Full Name
                        </label>
                        <input
                            name="fullName"
                            type="text"
                            placeholder="Enter your name"
                            required
                            className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                            Company
                        </label>
                        <input
                            name="company"
                            type="text"
                            placeholder="Organization name"
                            required
                            className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                        Email Address
                    </label>
                    <input
                        name="email"
                        type="email"
                        placeholder="name@company.com"
                        required
                        className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium"
                    />
                </div>

                <div className="space-y-2">
                    <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                        Request Type
                    </label>
                    <select
                        name="requestType"
                        defaultValue=""
                        required
                        className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium appearance-none cursor-pointer"
                    >
                        <option value="" disabled>
                            Select request type
                        </option>
                        <option>Policy Clarification</option>
                        <option>Data Retention Query</option>
                        <option>Audit Request</option>
                        <option>Other Compliance Support</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">
                        Message
                    </label>
                    <textarea
                        name="message"
                        rows={5}
                        placeholder="Briefly describe your request."
                        required
                        className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium resize-none"
                    />
                </div>

                {feedback && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`rounded-lg px-4 py-3 text-sm font-medium ${isSuccess ? "border border-emerald-300 bg-emerald-50 text-emerald-900" : "border border-rose-300 bg-rose-50 text-rose-900"}`}
                        role={isSuccess ? "status" : "alert"}
                        aria-live={isSuccess ? "polite" : "assertive"}
                    >
                        {feedback}
                    </motion.div>
                )}
                <button
                    type="submit"
                    className="w-full bg-primary text-white py-4 px-8 font-bold uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-3 hover:bg-primary-container active:scale-[0.98] transition-all shadow-xl"
                >
                    Send Compliance Request
                    <Send size={18} />
                </button>
            </div>
        </form>
    );
}

export default function PrivacyPolicy() {
    return (
        <div className="flex flex-col min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-24">
            <SEO
                title="Privacy Policy"
                description="Review our data governance and privacy policy covering data handling, retention, compliance processes, and support channels."
                path="/privacy-policy"
                type="article"
                noIndex
                modifiedTime={LAST_UPDATED}
                keywords={[
                    "privacy policy",
                    "data governance",
                    "compliance policy",
                    "industrial data handling",
                    "data retention policy",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "WebPage",
                    name: "Privacy Policy",
                    description: "Policy document outlining data governance, retention, and compliance request procedures.",
                }}
            />
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 sm:mb-12 bg-white border border-outline-variant rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg"
                >
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-3xl">
                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shrink-0">
                                    <FileText size={24} />
                                </div>
                                <span className="font-label text-xs uppercase tracking-widest font-bold text-primary">
                                    Governance & Policy
                                </span>
                            </div>
                            <h1 className="text-primary text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter mb-5">
                                Privacy Policy
                            </h1>
                            <p className="text-on-surface-variant text-base sm:text-lg leading-relaxed border-l-4 border-primary pl-5 sm:pl-6 max-w-3xl">
                                Standard Operating Procedure for Data Governance. Verified for global industrial operations. Last
                                updated: {LAST_UPDATED}.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:min-w-65">
                            <div className="bg-surface-container-low rounded-2xl p-4 border border-outline-variant">
                                <p className="text-xs uppercase tracking-widest text-on-surface-variant font-bold">Scope</p>
                                <p className="mt-2 text-sm font-medium text-primary">Data handling and retention</p>
                            </div>
                            <div className="bg-surface-container-low rounded-2xl p-4 border border-outline-variant">
                                <p className="text-xs uppercase tracking-widest text-on-surface-variant font-bold">Support</p>
                                <p className="mt-2 text-sm font-medium text-primary">Compliance review requests</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] gap-8 lg:gap-10 items-start">
                    <div className="space-y-5 sm:space-y-6">
                        {SECTIONS.map((section, i) => (
                            <motion.section
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ delay: i * 0.08 }}
                                className="bg-white border border-outline-variant rounded-2xl p-6 sm:p-8 shadow-sm"
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-11 h-11 rounded-xl bg-surface-container-low border border-outline-variant flex items-center justify-center shrink-0">
                                        <section.icon className="text-primary" size={20} />
                                    </div>
                                    <div className="min-w-0">
                                        <h2 className="text-xl sm:text-2xl font-bold text-primary">{section.title}</h2>
                                    </div>
                                </div>
                                <p className="text-on-surface-variant leading-relaxed text-base sm:text-lg">{section.content}</p>
                            </motion.section>
                        ))}
                    </div>

                    <div className="lg:sticky lg:top-28">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-5"
                        >
                            <div className="bg-primary text-white rounded-2xl p-6 sm:p-7 shadow-2xl">
                                <div className="flex items-center gap-3 mb-4">
                                    <Sparkles size={18} />
                                    <p className="text-xs uppercase tracking-[0.25em] font-bold opacity-80">Need help?</p>
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
                                    Request a compliance review
                                </h2>
                                <p className="text-white/85 leading-relaxed text-sm sm:text-base">
                                    Use the form below to contact the policy team directly with a clean, simple request.
                                </p>
                            </div>

                            <ComplianceRequestForm />
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
