import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';


interface FooterLink {
  name: string;
  path: string;
}

export default function Footer()  {
  const footerLinks: FooterLink[] = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms of Service', path: '/terms-of-service' },
    { name: 'ISO Certifications', path: '/iso-certifications' },
    { name: 'Support', path: '/support' },
  ];

  return (
    <footer className="w-full border-t border-outline-variant bg-surface py-12">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
            <div className="text-xl font-black tracking-tighter text-primary uppercase">
              PrimeForge Industries
            </div>
            <p className="text-sm text-on-surface-variant max-w-sm">
              Leading the transformation of industrial manufacturing through digital integration and material science innovation.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium text-on-surface-variant hover:text-primary underline underline-offset-4 decoration-outline-variant hover:decoration-primary transition-all"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex gap-4">
            <button className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors border border-outline-variant">
              <Mail size={18} />
            </button>
            <button className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors border border-outline-variant">
              <MapPin size={18} />
            </button>
            <button className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant hover:text-primary transition-colors border border-outline-variant">
              <Phone size={18} />
            </button>
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-on-surface-variant">
          <p>© 2024 PrimeForge Industries. Built for industrial precision.</p>
          <div className="flex gap-8 font-bold text-primary uppercase text-[10px] tracking-widest">
            <span>HQ: Detroit, USA</span>
            <span>R&D: Berlin, Germany</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
