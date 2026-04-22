import { Shield, Lock, Eye } from "lucide-react";

export const LAST_UPDATED = "April 2024";

export const SECTIONS = [
    {
        title: "Data Collection Principles",
        icon: Eye,
        content:
            "Kumar Sahil Forging Industries collects only the minimum necessary technical and corporate data required to facilitate industrial procurement and engineering consultations. We do not engage in the sale of corporate identities or project specifications to third-party data brokers.",
    },
    {
        title: "Technical Specification Security",
        icon: Lock,
        content:
            "All CAD files, blueprints, and material specifications uploaded via our secure portal are encrypted using AES-256 standards. Access is strictly limited to the assigned engineering team and project managers.",
    },
    {
        title: "Regulatory Compliance",
        icon: Shield,
        content:
            "Our data handling processes are audited annually to ensure compliance with global standards including GDPR, CCPA, and industry-specific regulations such as ITAR and EAR for sensitive technical data.",
    },
] as const;