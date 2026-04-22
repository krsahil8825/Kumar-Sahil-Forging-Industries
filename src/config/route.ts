interface Link {
    name: string;
    path: string;
}


// ==============================
// CTAs
// ==============================

export const CTA_LINKS: Link = {
    name: 'Request Quote',
    path: '/contact',
} as const;


// ==============================
// Products Links
// ==============================

export const PRODUCT_LINKS: Link = {
    name: 'Products',
    path: '/products',
} as const;

// ==============================
// Navlinks
// ==============================

export const NAVLINKS: Link[] = [
    { name: 'Home', path: '/' },
    PRODUCT_LINKS,
    { name: 'About', path: '/about' },
    CTA_LINKS,
] as const;



// ==============================
// Footer Links
// ==============================

export const FOOTER_LINKS: Link[] = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms of Service', path: '/terms-of-service' },
    { name: 'ISO Certifications', path: '/iso-certifications' },
    { name: 'Support', path: '/support' },
] as const;