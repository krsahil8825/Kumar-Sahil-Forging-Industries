import { Globe, Rocket, ShieldCheck, Warehouse } from "lucide-react";

interface Feature {
    icon: typeof Rocket;
    title: string;
    desc: string;
}

export const FEATURES: Feature[] = [
    {
        icon: Rocket,
        title: "Advanced Machinery",
        desc: "Next-gen CNC centers and laser sintering capabilities for complex geometries.",
    },
    {
        icon: ShieldCheck,
        title: "Quality Assurance",
        desc: "Six Sigma methodology and automated optical inspection at every stage.",
    },
    {
        icon: Warehouse,
        title: "Bulk Production",
        desc: "Capacity to handle 10,000+ unit orders with consistent dimensional accuracy.",
    },
    {
        icon: Globe,
        title: "Global Delivery",
        desc: "Strategic logistics hubs in 14 countries ensuring rapid turnaround times.",
    },
] as const;