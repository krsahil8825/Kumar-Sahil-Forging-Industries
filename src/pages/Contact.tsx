import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import contactHeroImage from '../assets/images/contact-hero.jpg';
import contactMapImage from '../assets/images/contact-map.jpg';

export default function Contact() {
  const contactInfo = [
    {
      title: 'Global Headquarters',
      desc: '1400 Industrial Parkway, Suite 200\nManufacturing District, MI 48126',
      icon: MapPin,
    },
    {
      title: 'Technical Support',
      desc: '+1 (800) 555-FORGE',
      icon: Phone,
      highlight: true,
    },
    {
      title: 'General Inquiries',
      desc: 'contact@primeforge.com',
      icon: Mail,
      highlight: true,
    },
  ];

  const regions = [
    { name: 'North America', locations: 'Detroit, Monterrey, Hamilton' },
    { name: 'EMEA Region', locations: 'Stuttgart, Sheffield, Poznan' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[400px] flex items-center overflow-hidden bg-primary-container">
        <div className="absolute inset-0 z-0">
          <img 
            src={contactHeroImage} 
            className="w-full h-full object-cover opacity-20 grayscale" 
            alt="Contact Hero" 
          />
          <div className="absolute inset-0 bg-primary/40 industrial-grid opacity-20" />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-white mb-6 animate-fade-in">Partner with Precision</h1>
            <p className="text-xl text-on-primary-container max-w-lg leading-relaxed">
              Reach out to our engineering team to discuss your industrial specifications and custom forge requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="max-w-[1280px] mx-auto px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white border border-outline-variant p-10"
            >
              <h2 className="text-primary mb-10 text-3xl">Inquiry Center</h2>
              <div className="space-y-10">
                {contactInfo.map((info, i) => (
                  <div key={i} className="flex items-start gap-6">
                    <div className="w-12 h-12 flex items-center justify-center bg-surface-container text-primary shrink-0">
                      <info.icon size={24} />
                    </div>
                    <div>
                      <p className="font-label text-xs uppercase text-on-surface-variant mb-2 font-bold tracking-widest">{info.title}</p>
                      <p className={`whitespace-pre-line leading-relaxed ${info.highlight ? 'text-primary font-bold text-lg' : 'text-on-surface-variant'}`}>
                        {info.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-surface-container-low border border-outline-variant p-10"
            >
              <h3 className="text-primary mb-6 text-xl">Regional Logistics Hubs</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {regions.map((region, i) => (
                  <div key={i}>
                    <p className="font-label text-xs tracking-widest uppercase text-primary font-black mb-2">{region.name}</p>
                    <p className="text-sm text-on-surface-variant leading-relaxed">{region.locations}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="relative aspect-video border border-outline-variant grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden group">
              <img 
                src={contactMapImage} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt="Detroit HQ map style"
              />
              <div className="absolute inset-0 bg-primary/10" />
              <div className="absolute bottom-6 left-6 bg-white px-4 py-2 border border-outline-variant text-[10px] font-black uppercase tracking-[0.2em] text-primary shadow-xl">
                Main Facility Detroit
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 bg-white border border-outline-variant overflow-hidden shadow-2xl"
          >
            <div className="bg-surface-container-low px-10 py-6 border-b border-outline-variant">
              <h3 className="text-primary tracking-tight font-bold">Project Specification Form</h3>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="p-10 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">Full Name</label>
                  <input type="text" placeholder="Enter your full name" className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">Company Name</label>
                  <input type="text" placeholder="e.g. ForgeTech Ltd" className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">Corporate Email</label>
                  <input type="email" placeholder="email@company.com" className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">Phone Number</label>
                  <input type="tel" placeholder="+1 (000) 000-0000" className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">Product Interest</label>
                <select className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium appearance-none cursor-pointer">
                  <option disabled selected>Select a product category</option>
                  <option>Industrial Steel Castings</option>
                  <option>Precision Machined Parts</option>
                  <option>Heavy Equipment Assembly</option>
                  <option>Custom Component Engineering</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest font-bold text-on-surface-variant">Detailed Requirements</label>
                <textarea rows={6} placeholder="Please describe your project needs, volume, and deadlines..." className="w-full bg-white border border-outline-variant px-4 py-3 focus:outline-none focus:border-primary transition-colors font-medium resize-none" />
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-primary text-white py-5 px-8 font-bold uppercase tracking-[0.2em] text-sm flex items-center justify-center gap-4 hover:bg-primary-container active:scale-[0.98] transition-all shadow-xl">
                  Get a Custom Quote
                  <Send size={18} />
                </button>
                <div className="mt-8 flex items-center justify-center gap-2 text-xs text-on-surface-variant opacity-60">
                  <Clock size={14} />
                  <span>Our engineers typically respond within 12 business hours.</span>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Industry Standard Strip */}
      <section className="bg-surface-container-high py-12 border-y border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="flex flex-wrap items-center justify-center gap-16 opacity-30 grayscale saturate-0 pointer-events-none">
            <span className="font-black tracking-[0.4em] uppercase text-xl">ISO-9001</span>
            <span className="font-black tracking-[0.4em] uppercase text-xl">AS9100D</span>
            <span className="font-black tracking-[0.4em] uppercase text-xl">ITAR-REG</span>
            <span className="font-black tracking-[0.4em] uppercase text-xl">IATF-16949</span>
          </div>
        </div>
      </section>
    </div>
  );
}
