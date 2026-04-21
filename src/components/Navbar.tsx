import { Link, useLocation } from 'react-router-dom';
import { Globe, User, Search, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full h-16 z-50 bg-white/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-8 flex justify-between items-center h-full">
        <Link to="/" className="text-xl font-black tracking-tighter text-primary uppercase">
          PrimeForge Industries
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-label uppercase text-xs font-semibold transition-colors duration-200 relative group
                ${location.pathname === link.path ? 'text-primary' : 'text-on-surface-variant hover:text-primary'}`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <button className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors">
              <Globe size={20} />
            </button>
            <button className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors">
              <User size={20} />
            </button>
          </div>
          <button className="bg-primary text-on-primary px-4 py-2 font-label text-sm uppercase tracking-wider active:scale-95 transition-transform">
            Request Quote
          </button>
          <button 
            className="md:hidden p-2 hover:bg-surface-container rounded-full"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-outline-variant p-4 flex flex-col gap-4 shadow-lg"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`font-label uppercase text-sm font-semibold p-2 rounded
                ${location.pathname === link.path ? 'bg-surface-container text-primary' : 'text-on-surface-variant'}`}
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
