import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

import { FOOTER_LINKS } from "@/src/config/nav-links";
import { SITE, BRAND, COMPANY } from "@/src/config/site-config";

export default function Footer() {
    return (
        <footer className="relative w-full overflow-hidden border-t border-outline-variant bg-[linear-gradient(180deg,#f7fafc_0%,#eef3f8_100%)]">
            <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />
            <div className="absolute -left-20 top-10 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />
            <div className="absolute -right-12 bottom-6 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />

            <div className="border border-outline-variant/70 bg-surface/85 px-5 py-8 shadow-[0_20px_60px_rgba(0,32,70,0.06)] backdrop-blur-sm sm:px-8 sm:py-10 lg:px-10">
                {/* Top Section */}
                <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_1fr]">
                    {/* Brand Info */}
                    <div className="flex flex-col gap-4 text-center lg:text-left">
                        <div className="space-y-2">
                            <p className="text-xs font-bold uppercase tracking-[0.35em] text-primary">Forging Excellence</p>
                            <h2 className="text-2xl font-black tracking-tight text-primary uppercase sm:text-3xl">{SITE.name}</h2>
                        </div>

                        <p className="mx-auto max-w-md text-sm leading-relaxed text-on-surface-variant lg:mx-0">
                            {COMPANY.description}
                        </p>

                        <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
                            <span className="rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                                {BRAND.tagline}
                            </span>
                            <span className="rounded-full border border-outline-variant bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-on-surface-variant">
                                Precision manufacturing
                            </span>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex flex-col gap-4 text-center lg:text-left">
                        <h3 className="text-xs font-bold uppercase tracking-[0.35em] text-primary">Quick Links</h3>

                        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                            {FOOTER_LINKS.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="rounded-xl border border-transparent px-3 py-2 text-sm text-on-surface-variant transition-all duration-200 hover:border-outline-variant hover:bg-white/80 hover:text-primary"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col gap-4 text-center lg:text-left">
                        <h3 className="text-xs font-bold uppercase tracking-[0.35em] text-primary">Contact</h3>

                        <div className="grid gap-3 text-sm text-on-surface-variant">
                            <div className="flex items-start justify-center gap-3 px-4 py-3 text-left lg:justify-start hover:rounded-2xl hover:border hover:border-outline-variant/70 hover:bg-white/70">
                                <Mail size={16} className="mt-0.5 shrink-0 text-primary" />
                                <a className="min-w-0 break-all leading-relaxed hover:text-primary" href={`mailto:${SITE.email}`}>
                                    {SITE.email}
                                </a>
                            </div>

                            <div className="flex items-start justify-center gap-3 px-4 py-3 text-left lg:justify-start hover:rounded-2xl hover:border hover:border-outline-variant/70 hover:bg-white/70">
                                <Phone size={16} className="mt-0.5 shrink-0 text-primary" />
                                <a className="leading-relaxed hover:text-primary" href={`tel:${SITE.phone}`}>
                                    {SITE.phone}
                                </a>
                            </div>

                            <div className="flex items-start justify-center gap-3 px-4 py-3 text-left lg:justify-start hover:rounded-2xl hover:border hover:border-outline-variant/70 hover:bg-white/70">
                                <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
                                <span className="leading-relaxed text-center lg:text-left">
                                    <span className="block">{SITE.address.street}</span>
                                    <span className="block">
                                        {SITE.address.city}, {SITE.address.state}
                                    </span>
                                    <span className="block">
                                        {SITE.address.country}, {SITE.address.zip}
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="mt-10 flex flex-col gap-4 border-t border-outline-variant/70 pt-6 text-center text-sm text-on-surface-variant sm:text-left lg:flex-row lg:items-center lg:justify-between">
                    <p>
                        Copyright &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
                    </p>

                    <div className="flex flex-wrap justify-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary lg:justify-end">
                        <span className="rounded-full border border-primary/10 bg-primary/5 px-3 py-1">{COMPANY.type}</span>
                        <span className="rounded-full border border-primary/10 bg-primary/5 px-3 py-1">
                            {SITE.address.country}
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
