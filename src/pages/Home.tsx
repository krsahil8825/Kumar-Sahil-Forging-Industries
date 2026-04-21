import { motion } from 'motion/react';
import { ShieldCheck, Target, Zap, Rocket, Warehouse, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroManufacturingImage from '../assets/images/hero-manufacturing.jpg';
import industrialComponentsImage from '../assets/images/industrial-components.jpg';
import customFabricationImage from '../assets/images/custom-fabrication.jpg';

export default function Home() {
  const trustBadges = [
    { icon: ShieldCheck, label: 'ISO 9001:2015' },
    { icon: Target, label: 'AS9100D PRECISION' },
    { icon: Zap, label: 'ISO 14001 ECO' },
    { icon: ShieldCheck, label: 'OHSAS 18001 SAFETY' },
  ];

  const features = [
    {
      icon: Rocket,
      title: 'Advanced Machinery',
      desc: 'Next-gen CNC centers and laser sintering capabilities for complex geometries.',
    },
    {
      icon: ShieldCheck,
      title: 'Quality Assurance',
      desc: 'Six Sigma methodology and automated optical inspection at every stage.',
    },
    {
      icon: Warehouse,
      title: 'Bulk Production',
      desc: 'Capacity to handle 10,000+ unit orders with consistent dimensional accuracy.',
    },
    {
      icon: Globe,
      title: 'Global Delivery',
      desc: 'Strategic logistics hubs in 14 countries ensuring rapid turnaround times.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[850px] flex items-center overflow-hidden bg-primary-container">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroManufacturingImage} 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-30 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-[1280px] mx-auto px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="font-label text-sm text-on-primary-container uppercase tracking-widest mb-6 block">Precision. Durability. Excellence.</span>
            <h1 className="text-white mb-8">High-Quality Manufacturing Solutions for Global Businesses</h1>
            <p className="text-xl text-white/80 mb-12 max-w-xl leading-relaxed">
              Forging excellence through advanced precision engineering, scalable production capacities, and ISO-certified quality control since 1984.
            </p>
            <div className="flex gap-4">
              <Link to="/products" className="bg-white text-primary px-10 py-5 font-bold uppercase tracking-widest text-sm hover:bg-surface-container-high transition-all active:scale-95 shadow-lg">
                View Catalog
              </Link>
              <Link to="/contact" className="border border-white/50 text-white px-10 py-5 font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all active:scale-95 backdrop-blur-sm">
                Request Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <div className="bg-surface-container-low py-10 border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-8 flex flex-wrap justify-between items-center gap-8 opacity-60">
          {trustBadges.map((badge, i) => (
            <div key={i} className="flex items-center gap-3">
              <badge.icon size={32} className="text-primary" />
              <span className="font-bold text-on-surface text-sm">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Bento */}
      <section className="py-24 max-w-[1280px] mx-auto px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="font-label text-primary uppercase text-sm block mb-2 tracking-widest">Portfolio</span>
            <h2 className="text-primary">Precision Categories</h2>
          </div>
          <Link to="/products" className="font-bold text-primary flex items-center gap-2 hover:underline group">
            View All Parts <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[800px] md:h-[600px]">
          <div className="md:col-span-8 relative group overflow-hidden border border-outline-variant">
            <img 
              src={industrialComponentsImage} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              alt="Industrial Components"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
            <div className="absolute bottom-0 p-10">
              <h3 className="text-white mb-3">Industrial Components</h3>
              <p className="text-white/70 max-w-md mb-6">High-tolerance mechanical parts for heavy machinery, aerospace, and automotive assembly lines.</p>
              <Link to="/products" className="bg-white text-primary px-8 py-3 text-xs font-bold uppercase tracking-widest">Explore Specs</Link>
            </div>
          </div>
          
          <div className="md:col-span-4 relative group overflow-hidden border border-outline-variant">
            <img 
              src={customFabricationImage} 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              alt="Custom Fabrication"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
            <div className="absolute bottom-0 p-10">
              <h3 className="text-white mb-2 text-xl">Custom Fabrication</h3>
              <Link to="/contact" className="text-white font-bold flex items-center gap-2 group/btn text-xs uppercase tracking-widest">
                Get Quote <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-4 relative group overflow-hidden border border-outline-variant bg-surface-container">
            <div className="absolute inset-0 industrial-grid opacity-10" />
            <div className="relative h-full p-10 flex flex-col justify-end">
              <h3 className="text-primary mb-3 text-xl">Machinery Parts</h3>
              <p className="text-on-surface-variant text-sm mb-4">OEM-grade replacements and specialized gears for high-precision systems.</p>
              <Link to="/products" className="text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2">Explore <ArrowRight size={14} /></Link>
            </div>
          </div>

          <div className="md:col-span-8 bg-primary p-10 flex items-center justify-between border border-outline-variant industrial-grid">
            <div className="max-w-md">
              <h3 className="text-white mb-4">Can't find what you need?</h3>
              <p className="text-white/70 mb-8 leading-relaxed">Our engineering team specializes in reverse engineering and custom CAD-to-Part manufacturing services.</p>
              <Link to="/contact" className="bg-white text-primary px-10 py-4 font-bold uppercase tracking-widest text-xs">Speak to an Engineer</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="text-center mb-16">
            <span className="font-label text-primary uppercase text-sm block mb-2 tracking-widest">Infrastructure</span>
            <h2 className="text-primary">Engineered for Reliability</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-10 border border-outline-variant hover:border-primary transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary flex items-center justify-center mb-8">
                  <feature.icon className="text-white" size={24} />
                </div>
                <h4 className="text-lg font-bold mb-4">{feature.title}</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
