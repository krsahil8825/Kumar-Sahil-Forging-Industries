import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "Data Collection Principles",
      icon: Eye,
      content: "PrimeForge Industries collects only the minimum necessary technical and corporate data required to facilitate industrial procurement and engineering consultations. We do not engage in the sale of corporate identities or project specifications to third-party data brokers."
    },
    {
      title: "Technical Specification Security",
      icon: Lock,
      content: "All CAD files, blueprints, and material specifications uploaded via our secure portal are encrypted using AES-256 standards. Access is strictly limited to the assigned engineering team and project managers."
    },
    {
      title: "Regulatory Compliance",
      icon: Shield,
      content: "Our data handling processes are audited annually to ensure compliance with global standards including GDPR, CCPA, and industry-specific regulations such as ITAR and EAR for sensitive technical data."
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-24">
      <div className="max-w-[800px] mx-auto px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-primary flex items-center justify-center text-white">
              <FileText size={24} />
            </div>
            <span className="font-label text-xs uppercase tracking-widest font-bold text-primary">Governance & Policy</span>
          </div>
          <h1 className="text-primary text-5xl font-black tracking-tighter mb-8">Privacy Policy</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed border-l-4 border-primary pl-6">
            Standard Operating Procedure for Data Governance. Verified for global industrial operations. Last updated: April 2024.
          </p>
        </motion.div>

        <div className="space-y-16">
          {sections.map((section, i) => (
            <motion.section 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <section.icon className="text-primary" size={20} />
                <h2 className="text-2xl font-bold text-primary">{section.title}</h2>
              </div>
              <p className="text-on-surface-variant leading-relaxed text-lg">
                {section.content}
              </p>
            </motion.section>
          ))}

          <section className="bg-surface-container p-8 border border-outline-variant">
            <h3 className="text-lg font-bold text-primary mb-4 uppercase tracking-tight">Contact Data Protection Officer</h3>
            <p className="text-sm text-on-surface-variant mb-6">
              For inquiries regarding data retention schedules or to request a secure audit of your project metadata, contact our compliance department.
            </p>
            <button className="bg-primary text-white px-6 py-3 text-xs font-bold uppercase tracking-widest active:scale-95 transition-transform">
              Send Compliance Request
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
