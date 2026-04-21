import { motion } from 'motion/react';
import { ArrowRight, Settings, Activity, ShieldCheck, Warehouse } from 'lucide-react';
import aboutHeroImage from '../assets/images/about-hero.jpg';
import heroManufacturingImage from '../assets/images/hero-manufacturing.jpg';
import advancedMetallurgyImage from '../assets/images/advanced-metallurgy.jpg';
import customFabricationImage from '../assets/images/custom-fabrication.jpg';
import structuralDesignImage from '../assets/images/structural-design.jpg';
import globalLogisticsImage from '../assets/images/global-logistics.jpg';
import sustainabilityImage from '../assets/images/sustainability.jpg';

export default function About() {
  const stats = [
    { value: '40+', label: 'Years of Experience' },
    { value: 'ISO 9001', label: 'Certified Quality' },
    { value: '15k+', label: 'Projects Delivered' },
    { value: '99.9%', label: 'Precision Accuracy' },
  ];

  const expertises = [
    {
      title: 'Structural Design',
      desc: 'In-house engineering team specializing in CAD/CAM optimization and structural stress analysis.',
      image: structuralDesignImage,
    },
    {
      title: 'Global Logistics',
      desc: 'Strategic positioning near major shipping hubs for expedited global distribution and delivery.',
      image: globalLogisticsImage,
    },
    {
      title: 'Sustainability',
      desc: 'Carbon-neutral target by 2030 through energy recycling and closed-loop water systems.',
      image: sustainabilityImage,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={aboutHeroImage} 
            alt="About Hero" 
            className="w-full h-full object-cover grayscale brightness-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1280px] mx-auto px-8 w-full">
          <div className="max-w-2xl">
            <span className="font-label text-sm text-on-primary-container uppercase tracking-[0.3em] mb-4 block">Precision. Durability. Excellence.</span>
            <h1 className="text-white mb-8">Forging the Future of Global Infrastructure</h1>
            <p className="text-xl text-white/70 max-w-xl leading-relaxed">
              PrimeForge Industries stands at the intersection of traditional heavy-duty craftsmanship and advanced automated precision.
            </p>
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-primary mb-10 leading-tight">A Legacy of Industrial Precision</h2>
              <div className="space-y-6 text-on-surface-variant leading-relaxed">
                <p>
                  Founded in 1982, PrimeForge Industries began with a single hydraulic press and a vision to redefine steel performance standards. Today, we operate 1.2 million square feet of climate-controlled production facilities across three continents.
                </p>
                <p>
                  Our commitment to 0.001mm tolerance levels has made us the preferred partner for aerospace, defense, and renewable energy sectors worldwide.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white border border-outline-variant p-10 hover:border-primary transition-colors">
                  <span className="text-5xl font-black text-primary block mb-3">{stat.value}</span>
                  <span className="font-label text-xs text-on-surface-variant uppercase font-bold tracking-widest">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Operations Bento */}
      <section className="py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-8 text-center mb-20">
          <h2 className="text-primary mb-4">State-of-the-Art Operations</h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>
        
        <div className="max-w-[1280px] mx-auto px-8 grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-[1200px] md:h-[700px]">
          <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden border border-outline-variant">
            <img 
              src={heroManufacturingImage} 
              className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105" 
              alt="Robotic Integration"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 p-10">
              <h3 className="text-white mb-2">Robotic Integration</h3>
              <p className="text-white/60 text-sm italic font-label uppercase text-[10px] tracking-widest">24/7 Automated production for consistent quality</p>
            </div>
          </div>

          <div className="md:col-span-2 relative group overflow-hidden border border-outline-variant">
            <img 
              src={advancedMetallurgyImage} 
              className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105" 
              alt="Advanced Metallurgy"
            />
            <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/20 transition-colors" />
            <div className="absolute inset-0 flex items-end p-8">
              <div className="bg-white p-6 w-full flex justify-between items-center group-hover:shadow-xl transition-all">
                <div>
                  <h4 className="text-primary font-bold text-lg mb-1 uppercase tracking-tight">Advanced Metallurgy</h4>
                  <p className="text-on-surface-variant text-[10px] font-label uppercase tracking-widest font-bold">Quality Assurance Lab</p>
                </div>
                <Activity className="text-primary" />
              </div>
            </div>
          </div>

          <div className="relative group overflow-hidden border border-outline-variant">
            <img 
              src={customFabricationImage} 
              className="w-full h-full object-cover grayscale brightness-50 transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105" 
              alt="Heavy Forge"
            />
          </div>

          <div className="relative group overflow-hidden border border-outline-variant bg-primary-container p-10 flex flex-col justify-center">
            <div className="absolute inset-0 industrial-grid opacity-20 pointer-events-none" />
            <Settings className="text-on-primary-container mb-6" size={40} />
            <h4 className="text-white font-bold mb-3 uppercase tracking-tight">CNC Machining</h4>
            <p className="text-white/60 text-xs leading-relaxed">5-Axis vertical machining centers for complex geometric profiles and extreme tolerances.</p>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-primary mb-4 leading-tight">Human Expertise. Industrial Scale.</h2>
              <p className="text-on-surface-variant leading-relaxed">Our team of 450+ engineers, technicians, and logistics experts ensure that every forge stroke meets our exacting standards.</p>
            </div>
            <button className="border-2 border-primary text-primary font-bold px-8 py-4 uppercase text-xs tracking-widest hover:bg-primary hover:text-white transition-all active:scale-95">
              Download Capability Statement
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {expertises.map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white border border-outline-variant overflow-hidden group shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="h-56 overflow-hidden relative">
                  <img src={item.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={item.title} />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="p-10">
                  <h4 className="text-xl font-bold text-primary mb-3">{item.title}</h4>
                  <p className="text-sm text-on-surface-variant mb-8 leading-relaxed">{item.desc}</p>
                  <button className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest group/link">
                    Learn More <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
