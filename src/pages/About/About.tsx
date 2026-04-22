import { AboutHero } from "./AboutHero";
import { AboutLegacy } from "./AboutLegacy";
import { AboutOperations } from "./AboutOperations";
import { AboutExpertise } from "./AboutExpertise";
import SEO from "@/src/components/SEO";

export default function About() {
    return (
        <div className="flex flex-col">
            <SEO
                title="About"
                description="Learn about our forging legacy, modern manufacturing operations, and engineering expertise in delivering high-strength steel solutions."
                path="/about"
                keywords={[
                    "about forging company",
                    "forging manufacturing legacy",
                    "industrial operations",
                    "engineering expertise",
                    "forged steel quality",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "AboutPage",
                    name: "About Kumar Sahil Forging Industries",
                    description:
                        "Company profile covering legacy, manufacturing operations, and domain expertise in forged industrial components.",
                }}
            />
            <AboutHero />
            <AboutLegacy />
            <AboutOperations />
            <AboutExpertise />
        </div>
    );
}
