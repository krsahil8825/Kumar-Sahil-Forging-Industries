import { CONTACT } from "@/src/config/site-config";

export default function ContactStandardsStrip() {
    return (
        <section className="bg-surface-container-high py-12 border-y border-outline-variant">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-wrap items-center justify-center gap-16 opacity-30 grayscale saturate-0 pointer-events-none">
                    {CONTACT.standards.map((standard) => (
                        <span key={standard} className="font-black tracking-[0.4em] uppercase text-xl">
                            {standard}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}