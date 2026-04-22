import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import { FOOTER_LINKS } from "@/src/config/route";
import { SITE, BRAND, COMPANY } from "@/src/config/site-config";

export default function Footer() {
    return (
        <footer className="w-full border-t border-outline-variant bg-surface py-12">
            <div className="max-w-7xl mx-auto px-6">
                {/* Top Section */}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
                    {/* Brand Info */}

                    <div className="flex flex-col gap-3 text-center md:text-left">
                        <h2 className="text-lg font-black tracking-tight text-primary uppercase">{SITE.name}</h2>

                        <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm mx-auto md:mx-0">
                            {COMPANY.description}
                        </p>

                        <span className="text-xs uppercase tracking-widest text-primary font-bold">{BRAND.tagline}</span>
                    </div>

                    {/* Navigation Links */}

                    <div className="flex flex-col items-center md:items-start gap-3">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-primary text-center md:text-left">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-2 text-center md:text-left">
                            {FOOTER_LINKS.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-sm text-on-surface-variant hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}

                    <div className="flex flex-col items-center md:items-start gap-4">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-primary text-center md:text-left">
                            Contact
                        </h3>

                        <div className="flex flex-col gap-3 text-sm text-on-surface-variant">
                            <div className="flex items-center justify-center md:justify-start gap-2 w-full">
                                <Mail size={16} />
                                <span className="break-all min-w-0">
                                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                                </span>
                            </div>

                            <div className="flex items-center justify-center md:justify-start gap-2 w-full">
                                <Phone size={16} />
                                <span>
                                    <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
                                </span>
                            </div>

                            <div className="flex items-center justify-center md:justify-start gap-2 w-full">
                                <MapPin size={16} />
                                <span>
                                    {SITE.address.street}, {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="pt-6 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-on-surface-variant">
                    <p>
                        Copyright &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
                    </p>

                    <div className="flex gap-6 text-xs uppercase tracking-widest text-primary font-semibold">
                        <span>{COMPANY.type}</span>
                        <span>{SITE.address.country}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
