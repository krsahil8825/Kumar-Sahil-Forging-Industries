import { BookOpen, MessageSquare, ShieldCheck, Terminal } from "lucide-react";

export const RESOURCE_CARD = [
    {
        title: "Technical Documentation",
        desc: "CAD guidelines, tolerances, and material specs for industrial procurement teams.",
        icon: Terminal,
    },
    {
        title: "Quality & Compliance",
        desc: "Batch certifications, inspection records, and quality documents for regulated projects.",
        icon: ShieldCheck,
    },
    {
        title: "Process Training",
        desc: "Practical onboarding for quoting, order handling, and production planning workflows.",
        icon: BookOpen,
    },
    {
        title: "Support Desk",
        desc: "Direct help for order status, shipment updates, and engineering questions.",
        icon: MessageSquare,
    },
];

export const FAQ = [
    {
        q: "What is the usual lead time for industrial orders?",
        a: "Lead times depend on material availability, quantity, and finishing requirements, but most standard orders are confirmed after the production review stage.",
    },
    {
        q: "Do you provide certification and inspection documents?",
        a: "Yes. Orders can include material certificates, inspection summaries, and compliance documents when required.",
    },
    {
        q: "Can you work from technical drawings or sample parts?",
        a: "Yes. The support team can review drawings, samples, and specification notes before production planning begins.",
    },
    {
        q: "What kind of support do you offer after delivery?",
        a: "We help with shipment tracking, documentation follow-up, and any project-level clarification after dispatch.",
    },
];