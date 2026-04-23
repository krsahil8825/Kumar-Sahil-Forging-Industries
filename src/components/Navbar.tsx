import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { NAVLINKS, CTA_LINKS } from "@/src/config/nav-links";
import { SITE } from "@/src/config/site-config";

export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full h-16 z-50 bg-white/95 backdrop-blur-sm border-b border-outline-variant">
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-full">
                {/* Logo */}
                <Link to="/" className="font-black tracking-tight text-primary uppercase">
                    <span className="text-lg lg:hidden">{SITE.shortName}</span>
                    <span className="hidden lg:block text-xl">{SITE.name}</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {NAVLINKS.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`font-label uppercase text-xs font-semibold relative
                                ${location.pathname === link.path ? "text-primary" : "text-on-surface-variant hover:text-primary"}`}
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

                {/* Right Section */}
                <div className="flex items-center gap-3">
                    {/* CTA → ONLY DESKTOP */}
                    <button
                        onClick={() => navigate(CTA_LINKS.path)}
                        className="hidden md:block bg-primary text-on-primary px-4 py-2 text-sm uppercase tracking-wider active:scale-95 transition"
                    >
                        {CTA_LINKS.name}
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 hover:bg-surface-container rounded"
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
                    className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-outline-variant p-4 flex flex-col gap-3 shadow-lg"
                >
                    {NAVLINKS.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`text-sm font-semibold p-2 rounded uppercase
                                ${location.pathname === link.path ? "bg-surface-container text-primary" : "text-on-surface-variant"}`}
                        >
                            {link.name}
                        </Link>
                    ))}

                    {/* CTA → ONLY MOBILE */}
                    <button
                        onClick={() => {
                            setIsMobileMenuOpen(false);
                            navigate(CTA_LINKS.path);
                        }}
                        className="mt-2 bg-primary text-on-primary px-4 py-2 text-sm uppercase tracking-wider"
                    >
                        {CTA_LINKS.name}
                    </button>
                </motion.div>
            )}
        </nav>
    );
}
