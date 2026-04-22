import ContactDetails from "./ContactDetails";
import ContactForm from "./ContactForm";
import ContactHero from "./ContactHero";
import ContactStandardsStrip from "./ContactStandardsStrip.tsx";
import SEO from "@/src/components/SEO";
import { SITE } from "@/src/config/site-config";

export default function Contact() {
    return (
        <div className="flex flex-col">
            <SEO
                title="Contact"
                description="Contact our engineering and support teams for quotations, technical clarifications, compliance discussions, and project consultations."
                path="/contact"
                keywords={[
                    "contact forging company",
                    "request forging quotation",
                    "technical support manufacturing",
                    "industrial project consultation",
                    "forging supplier contact",
                ]}
                jsonLd={{
                    "@context": "https://schema.org",
                    "@type": "ContactPage",
                    name: "Contact Kumar Sahil Forging Industries",
                    description: "Reach our global headquarters for technical support and business inquiries.",
                    contactPoint: {
                        "@type": "ContactPoint",
                        telephone: SITE.phone,
                        email: SITE.email,
                        contactType: "customer support",
                        areaServed: "Worldwide",
                        availableLanguage: ["English"],
                    },
                }}
            />
            <ContactHero />

            <section className="max-w-7xl mx-auto px-8 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <ContactDetails />
                    <ContactForm />
                </div>
            </section>

            <ContactStandardsStrip />
        </div>
    );
}
