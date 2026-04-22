import HomeCategories from "./HomeCategories";
import HomeHero from "./HomeHero";
import HomeInfrastructure from "./HomeInfrastructure";
import HomeTrustBadges from "./HomeTrustBadges";
import SEO from "@/src/components/SEO";
import { SITE } from "@/src/config/site-config";

export default function Home() {
    const origin = typeof window !== "undefined" ? window.location.origin : "";

    return (
        <div className="flex flex-col">
            <SEO
                title="Industrial Forging Manufacturer"
                description="Kumar Sahil Forging Industries delivers precision forged steel components with high-tolerance engineering, certified quality systems, and global supply capability."
                path="/"
                keywords={[
                    "industrial forging manufacturer",
                    "precision forged steel components",
                    "forged parts supplier",
                    "ISO certified forging company",
                    "high strength steel components",
                ]}
                jsonLd={[
                    {
                        "@context": "https://schema.org",
                        "@type": "Organization",
                        name: SITE.name,
                        url: origin || undefined,
                        email: SITE.email,
                        telephone: SITE.phone,
                        address: {
                            "@type": "PostalAddress",
                            streetAddress: SITE.address.street,
                            addressLocality: SITE.address.city,
                            addressRegion: SITE.address.state,
                            postalCode: SITE.address.zip,
                            addressCountry: SITE.address.country,
                        },
                    },
                    {
                        "@context": "https://schema.org",
                        "@type": "WebSite",
                        name: SITE.name,
                        url: origin || undefined,
                        potentialAction: {
                            "@type": "SearchAction",
                            target: `${origin || ""}/products?search={search_term_string}`,
                            "query-input": "required name=search_term_string",
                        },
                    },
                ]}
            />
            <HomeHero />
            <HomeTrustBadges />
            <HomeCategories />
            <HomeInfrastructure />
        </div>
    );
}
