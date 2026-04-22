import { ShieldCheck, ClipboardCheck, Zap } from "lucide-react";

export const ISO_CERTIFICATIONS = [
    {
        title: "ISO 9001:2015",
        subtitle: "Quality Management Systems",
        desc: "Our foundational certification ensuring consistent product quality and continuous improvement in all manufacturing sectors.",
        expiry: "Nov 2026",
        status: "Verified",
        icon: ClipboardCheck,
    },
    {
        title: "AS9100D",
        subtitle: "Aerospace Quality Standards",
        desc: "Strict adherence to the demanding requirements of the aerospace, space, and defense industries.",
        expiry: "Jan 2027",
        status: "Active",
        icon: ShieldCheck,
    },
    {
        title: "ISO 14001:2015",
        subtitle: "Environmental Management",
        desc: "Demonstrating our commitment to reducing industrial waste and optimizing resource efficiency across global facilities.",
        expiry: "Mar 2026",
        status: "Active",
        icon: Zap,
    },
] as const;