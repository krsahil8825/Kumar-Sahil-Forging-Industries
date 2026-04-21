import { motion } from 'motion/react';
import { Gavel, Scale, AlertTriangle, CheckCircle } from 'lucide-react';

export default function TermsOfService() {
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
              <Gavel size={24} />
            </div>
            <span className="font-label text-xs uppercase tracking-widest font-bold text-primary">Legal Framework</span>
          </div>
          <h1 className="text-primary text-5xl font-black tracking-tighter mb-8">Terms of Service</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed border-l-4 border-primary pl-6">
            Binding Master Services Agreement for industrial supply and technical consultation.
          </p>
        </motion.div>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
              <Scale size={20} /> 1. Scope of Agreement
            </h2>
            <p className="text-on-surface-variant leading-relaxed">
              These terms govern the use of the PrimeForge Industries digital catalog, the submission of technical specifications for quote requests, and the general professional relationship between PrimeForge and its corporate partners.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
              <AlertTriangle size={20} /> 2. Technical Accuracy
            </h2>
            <p className="text-on-surface-variant leading-relaxed">
              While every effort is made to ensure catalog accuracy, material properties and tolerances specified in our digital inventory are representative. Final production specifications will be verified through a formal Technical Review Process (TRP) post-quote.
            </p>
          </section>

          <section className="bg-primary/5 p-8 border-l-4 border-primary">
            <h3 className="font-bold text-primary mb-2 flex items-center gap-2 uppercase text-sm tracking-widest">
              <CheckCircle size={16} /> Intellectual Property Note
            </h3>
            <p className="text-sm text-on-surface-variant">
              PrimeForge Industries retains all proprietary rights to its manufacturing methodologies and "Forge-Sync" automation protocols. Customer-provided CAD data remains the exclusive property of the customer under a non-disclosure framework.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. Quotation Validity</h2>
            <p className="text-on-surface-variant leading-relaxed">
              All quotes generated via this portal are valid for 30 calendar days, subject to material price fluctuations in global markets (Steel, Titanium, Aluminum).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
