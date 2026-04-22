import ContactDetails from "./ContactDetails";
import ContactForm from "./ContactForm";
import ContactHero from "./ContactHero";
import ContactStandardsStrip from "./ContactStandardsStrip.tsx";

export default function Contact() {
    return (
        <div className="flex flex-col">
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
