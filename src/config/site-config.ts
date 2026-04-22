// ==============================
// Core Site Configuration
// ==============================

export const SITE = {
    url: "kumarsahilforgingindustries.pages.dev",
    email: "contact@kumarsahilforgingindustries.pages.dev",
    phone: "+91 XXXXXXXXXX",
    locale: "en-IN",
    name: "Kumar Sahil Forging Industries",
    shortName: "KSFI",
    address: {
        street: "123 Industrial Area, Sector 62",
        city: "Noida",
        state: "Uttar Pradesh",
        zip: "110001",
        country: "India",
    },
    regional_address: [
        { region: "North America", address: "456 Industrial Park, Houston, TX 77001, USA" },
        { region: "Europe", address: "789 Manufacturing Blvd, Frankfurt, Germany 60327" },
    ]
} as const;


// ==============================
// Contact Content
// ==============================

const headquartersAddress = `${SITE.address.street}\n${SITE.address.city}, ${SITE.address.state} ${SITE.address.zip}\n${SITE.address.country}`;

export const CONTACT = {
    inquiryPoints: [
        {
            title: "Global Headquarters",
            desc: headquartersAddress,
            type: "address",
            highlight: false,
        },
        {
            title: "Technical Support",
            desc: SITE.phone,
            type: "phone",
            highlight: true,
        },
        {
            title: "General Inquiries",
            desc: SITE.email,
            type: "email",
            highlight: true,
        },
    ],
    regionalHubs: SITE.regional_address,
    standards: ["ISO-9001", "AS9100D", "ITAR-REG", "IATF-16949"],
    responseTime: "Our engineers typically respond within 12 business hours.",
    mapLabel: `Main Facility ${SITE.address.city}`,
} as const;


// ==============================
// Branding
// ==============================

export const BRAND = {
    name: SITE.name,
    short: SITE.shortName,

    tagline: "Precision. Strength. Reliability.",

    themeColor: "#0A1F2C",

    icons: {
        favicon: "/site/favicon.ico",
        variants: {
            png: "/site/favicon.png",
            svg: "/site/favicon.svg",
        },
        sizes: {
            sm: "/site/favicon-16x16.png",
            md: "/site/favicon-32x32.png",
            lg: "/site/favicon-180x180.png",
            xl: "/site/favicon-192x192.png",
        }
    }
} as const;


// ==============================
// Company Information
// ==============================

export const COMPANY = {
    type: "Steel Forging & Manufacturing",

    description:
        "Kumar Sahil Forging Industries is a precision-driven manufacturing company specializing in high-quality forged steel components for industrial applications.",

    tagline:
        "Delivering high-strength forged components with precision engineering and industrial reliability.",

    services: [
        "Closed Die Forging",
        "Open Die Forging",
        "Custom Metal Fabrication",
        "CNC Machining",
        "Heat Treatment",
        "Quality Testing & Inspection"
    ],
} as const;


// ==============================
// About Content
// ==============================

export const ABOUT = {
    intro:
        "We combine traditional forging expertise with modern engineering practices to manufacture durable and high-performance steel components.",

    operations:
        "Our operations are built on controlled manufacturing processes, advanced machinery, and strict quality standards to ensure consistency and reliability.",

    infrastructure:
        "Our facility is equipped with modern forging units, CNC machining systems, and precision testing equipment to maintain high production efficiency and product integrity.",

    philosophy:
        "We focus on long-term partnerships, delivering engineering excellence through quality, trust, and continuous improvement.",

    legacy: {
        since: "Since 1982",
        title: "A Legacy of Industrial Precision",
        paragraphs: [
            "Founded in 1982, Kumar Sahil Forging Industries began with a single hydraulic press and a vision to redefine steel performance standards. Today, we operate 1.2 million square feet of climate-controlled production facilities across three continents.",
            "Our commitment to 0.001mm tolerance levels has made us the preferred partner for aerospace, defense, and renewable energy sectors worldwide.",
        ],
    },
} as const;


// ==============================
// SEO Configuration
// ==============================

export const SEO = {
    title: SITE.name,

    description:
        "Steel forging and manufacturing company delivering high-quality forged components with precision engineering and reliable industrial solutions.",

    keywords: [
        "steel forging",
        "forging industries",
        "metal fabrication",
        "CNC machining",
        "forged components",
        "industrial manufacturing",
        "custom metal parts",
        "engineering company India",
        "heavy industry supplier",
    ],
} as const;