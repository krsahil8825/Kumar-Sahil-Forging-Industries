import { motion } from 'motion/react';
import { Award, ShieldCheck, ClipboardCheck, Zap } from 'lucide-react';

export default function ISOCertifications() {
  const certs = [
    {
      title: "ISO 9001:2015",
      subtitle: "Quality Management Systems",
      desc: "Our foundational certification ensuring consistent product quality and continuous improvement in all manufacturing sectors.",
      expiry: "Nov 2026",
      status: "Verified",
      icon: ClipboardCheck
    },
    {
      title: "AS9100D",
      subtitle: "Aerospace Quality Standards",
      desc: "Strict adherence to the demanding requirements of the aerospace, space, and defense industries.",
      expiry: "Jan 2027",
      status: "Active",
      icon: ShieldCheck
    },
    {
      title: "ISO 14001:2015",
      subtitle: "Environmental Management",
      desc: "Demonstrating our commitment to reducing industrial waste and optimizing resource efficiency across global facilities.",
      expiry: "Mar 2026",
      status: "Active",
      icon: Zap
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-24">
      <div className="max-w-[1000px] mx-auto px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary flex items-center justify-center text-white rounded-full shadow-2xl">
              <Award size={32} />
            </div>
          </div>
          <h1 className="text-primary text-5xl font-black mb-4 uppercase tracking-tighter">Accreditations</h1>
          <p className="text-on-surface-variant max-w-xl mx-auto text-lg">
            Third-party certified standards that define our commitment to engineering integrity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certs.map((cert, i) => (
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
              <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold mb-4">{cert.subtitle}</p>
              <p className="text-sm text-on-surface-variant leading-relaxed mb-8 flex-grow">{cert.desc}</p>
              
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
          className="mt-20 p-12 bg-surface-container border border-outline-variant industrial-grid"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-primary text-2xl font-bold mb-4">Need Verification Documents?</h3>
            <p className="text-on-surface-variant mb-10">
              Download the full PDF certification packages for our US, EU, and Asian facilities to include in your vendor qualification files.
            </p>
            <button className="bg-primary text-white px-10 py-4 font-bold uppercase tracking-[0.2em] text-xs hover:bg-primary-container active:scale-95 transition-all shadow-xl">
              Download Certification Bundle
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
