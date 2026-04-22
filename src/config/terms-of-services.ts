export const TOS_LAST_UPDATED = "April 2026";

export const TOS_HIGHLIGHTS = [
    {
        title: "Contract Scope",
        value: "Industrial supply and engineering support",
    },
    {
        title: "Quote Validity",
        value: "30 calendar days unless stated otherwise",
    },
    {
        title: "Compliance",
        value: "Quality and documentation aligned to project requirements",
    },
] as const;

export const TOS_SECTIONS = [
    {
        id: "scope",
        title: "Scope of Agreement",
        content:
            "These terms govern access to the digital catalog, technical consultation requests, and commercial interactions for industrial manufacturing and supply projects.",
    },
    {
        id: "quotes",
        title: "Commercial Quotations",
        content:
            "Quotations are based on submitted drawings, material standards, tolerances, and volume assumptions. Any material revision to specifications may require quote revalidation.",
    },
    {
        id: "lead-times",
        title: "Order Confirmation and Lead Times",
        content:
            "Production lead times begin only after purchase order confirmation, technical review closure, and availability of required raw materials.",
    },
    {
        id: "technical-accuracy",
        title: "Technical Accuracy and Responsibilities",
        content:
            "Catalog values are indicative for reference planning. Final manufacturing parameters are confirmed through approved drawings and agreed inspection criteria.",
    },
    {
        id: "quality",
        title: "Quality, Inspection, and Acceptance",
        content:
            "Inspection standards, test reports, and acceptance criteria follow the customer purchase contract and applicable industry quality requirements.",
    },
    {
        id: "ip",
        title: "Confidentiality and Intellectual Property",
        content:
            "Customer-provided files, drawings, and specifications remain customer property. Internal process methods, tooling strategy, and know-how remain proprietary to Primeforge Industries.",
    },
    {
        id: "liability",
        title: "Limitation of Liability",
        content:
            "Liability is limited to the commercial value of the affected order unless otherwise agreed in a signed contract. Indirect or consequential losses are excluded where permitted by law.",
    },
    {
        id: "resolution",
        title: "Governing Terms and Resolution",
        content:
            "Any dispute is handled through good-faith commercial negotiation first, followed by the jurisdiction and dispute process defined in the signed business agreement.",
    },
] as const;

export const TOS_CONTRACT_NOTICE = {
    title: "Contract Notice",
    content:
        "Final supply, payment, delivery, and acceptance conditions are defined by the signed purchase order and project contract. If contract-specific clauses conflict with these terms, signed commercial agreements take precedence.",
} as const;
