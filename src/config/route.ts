// ==============================
// Navlinks
// ==============================

export const NAVLINKS = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
] as const;

// ==============================
// CTAs
// ==============================

export const CTA_LINKS = {
    name: 'Request Quote',
    path: '/contact',
} as const;

// ==============================
// Footer Links
// ==============================

export const FOOTER_LINKS = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms of Service', path: '/terms-of-service' },
    { name: 'ISO Certifications', path: '/iso-certifications' },
    { name: 'Support', path: '/support' },
] as const;