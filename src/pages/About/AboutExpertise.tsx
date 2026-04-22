import { EXPERTISES } from "@/src/config/expertises";
import { CAPABILITY_STATEMENT_PATH } from "@/src/config/static-files";
import { ExpertiseCard } from "./ExpertiseCard";

export function AboutExpertise() {
    return (
        <section className="py-24 bg-surface">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <div className="max-w-xl">
                        <h2 className="text-primary mb-4 leading-tight">Human Expertise. Industrial Scale.</h2>
                        <p className="text-on-surface-variant leading-relaxed">
                            Our team of 450+ engineers, technicians, and logistics experts ensure that every forge stroke meets
                            our exacting standards.
                        </p>
                    </div>
                    <a
                        href={CAPABILITY_STATEMENT_PATH}
                        download
                        className="border-2 border-primary text-primary font-bold px-8 py-4 uppercase text-xs tracking-widest hover:bg-primary hover:text-white transition-all active:scale-95"
                    >
                        Download Capability Statement
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {EXPERTISES.map((item) => (
                        <ExpertiseCard key={item.title} title={item.title} desc={item.desc} image={item.image} />
                    ))}
                </div>
            </div>
        </section>
    );
}
