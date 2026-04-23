// ==============================
// Core Site Configuration
// ==============================

export const SITE = {
    name: "Kumar Sahil Forging Industries",
    shortName: "KSFI",
    email: "contact@example.com",
    phone: "+91 XXXXXXXXXX",
    url: "https://kumarsahilforgingindustries.pages.dev",
    address: {
        street: "123 Industrial Area, Sector 62",
        city: "Noida",
        state: "Uttar Pradesh",
        zip: "110001",
        country: "India",
    },
    regionalHubs: [
        { region: "North America", address: "456 Industrial Park, Houston, TX 77001, USA" },
        { region: "Europe", address: "789 Manufacturing Blvd, Frankfurt, Germany 60327" },
    ],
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
    regionalHubs: SITE.regionalHubs,
    standards: ["ISO-9001", "AS9100D", "ITAR-REG", "IATF-16949"],
    responseTime: "Our engineering team typically responds within 12 business hours.",
    mapLabel: `Main Facility ${SITE.address.city}`,
} as const;


// ==============================
// Branding
// ==============================

export const BRAND = {
    tagline: "Precision. Strength. Reliability.",
} as const;


// ==============================
// Company Information
// ==============================

export const COMPANY = {
    type: "Steel Forging & Manufacturing",

    description:
        "Kumar Sahil Forging Industries is a precision-driven manufacturing company specializing in high-quality forged steel components for industrial applications.",
} as const;


// ==============================
// About Content
// ==============================

export const ABOUT = {
    intro:
        "We combine traditional forging expertise with modern engineering practices to manufacture durable and high-performance steel components.",

    operations:
        "Our operations are built on controlled manufacturing processes, advanced machinery, and strict quality standards to ensure consistency and reliability.",

    legacy: {
        since: "Since 1982",
        title: "A Legacy of Industrial Precision",
        paragraphs: [
            "Founded in 1982, Kumar Sahil Forging Industries began with a single hydraulic press and a vision to redefine steel performance standards. Today, we operate 1.2 million square feet of climate-controlled production facilities across three continents.",
            "Our commitment to 0.001mm tolerance levels has made us the preferred partner for aerospace, defense, and renewable energy sectors worldwide.",
        ],
    },
} as const;
