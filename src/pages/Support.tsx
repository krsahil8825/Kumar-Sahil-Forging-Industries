import { motion } from 'motion/react';
import { HelpCircle, Terminal, BookOpen, MessageSquare, PhoneCall } from 'lucide-react';

export default function Support() {
  const resourceCards = [
    {
      title: "Technical Docs",
      desc: "Detailed CAD integration guides and material safety data sheets.",
      icon: Terminal
    },
    {
      title: "User Education",
      desc: "Live workshops on 'Forge-Sync' integration and automated procurement.",
      icon: BookOpen
    },
    {
      title: "Community Portal",
      desc: "Knowledge base and peer-to-peer engineering forums.",
      icon: MessageSquare
    }
  ];

  return (
    <div className="flex flex-col min-h-screen pt-24 pb-24">
      <div className="max-w-[1280px] mx-auto px-8 w-full">
        {/* Support Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center bg-primary p-12 text-white industrial-grid mb-16 shadow-2xl">
          <div className="max-w-2xl mb-8 lg:mb-0">
            <div className="flex items-center gap-3 mb-4">
              <HelpCircle className="text-on-primary-container" size={32} />
              <span className="font-label text-sm uppercase tracking-widest font-black text-on-primary-container">Maintenance & Support</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-black tracking-tighter mb-6">How can our engineers help you?</h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-lg">
              Dedicated technical assistance for technical specifications, order tracking, and production consultations.
            </p>
          </div>
          <button className="bg-white text-primary px-10 py-5 font-black uppercase tracking-widest text-sm hover:bg-surface-container-high transition-all active:scale-95 flex items-center gap-3 shadow-xl">
            <PhoneCall size={18} />
            Connect Live
          </button>
        </div>

        {/* Support Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {resourceCards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white border border-outline-variant p-10 group hover:border-primary transition-all duration-300"
            >
              <div className="w-12 h-12 bg-surface-container flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-colors">
                <card.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">{card.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                {card.desc}
              </p>
              <button className="mt-8 text-xs font-black uppercase tracking-widest text-primary hover:underline underline-offset-4">
                Access Center
              </button>
            </motion.div>
          ))}
        </div>

        {/* FAQs */}
        <section className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black text-primary mb-12 text-center uppercase tracking-tight">Technical FAQ</h2>
          <div className="space-y-6">
            {[
              { q: "What is the typical lead time for custom forges?", a: "Standard lead times range from 2–6 weeks depending on material complexity and volume. Expedited 72-hour service is available for priority aerospace clients." },
              { q: "Do you provide material certifications per batch?", a: "Yes, every shipment includes a digitally signed Material Certification Package (MCP) complying with ISO requirements." },
              { q: "Can I integrate my procurement software with your API?", a: "Our 'Forge-Connect' API supports direct integration with SAP, Oracle, and other major ERP systems for automated replenishment." }
            ].map((faq, i) => (
              <details key={i} className="group border border-outline-variant bg-white">
                <summary className="list-none p-6 cursor-pointer flex justify-between items-center hover:bg-surface-container transition-colors">
                  <span className="font-bold text-primary">{faq.q}</span>
                  <HelpCircle className="text-outline group-open:rotate-180 transition-transform" size={20} />
                </summary>
                <div className="p-6 pt-0 text-on-surface-variant leading-relaxed border-t border-outline-variant bg-surface-container/30">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
