import { ShieldCheck, Target, Zap } from "lucide-react";


interface Badge {
    icon: React.ComponentType<{ size?: number; className?: string }>;
    label: string;
}


export const TRUST_BADGES: Badge[] = [
    { icon: ShieldCheck, label: "ISO 9001:2015" },
    { icon: Target, label: "AS9100D PRECISION" },
    { icon: Zap, label: "ISO 14001 ECO" },
    { icon: ShieldCheck, label: "OHSAS 18001 SAFETY" },
] as const;