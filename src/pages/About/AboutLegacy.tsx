import { STATS } from "@/src/config/stats";
import { ABOUT } from "@/src/config/site-config";
import { StatCard } from "@/src/pages/About/StatCard";

export function AboutLegacy() {
    return (
        <section className="bg-surface py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-20 items-start">
                    <div className="lg:col-span-5 lg:sticky lg:top-24">
                        <span className="mb-4 block font-label text-xs font-bold uppercase tracking-[0.28em] text-primary sm:mb-5">
                            {ABOUT.legacy.since}
                        </span>
                        <h2 className="mb-6 text-primary leading-tight sm:mb-8 lg:mb-10">
                            {ABOUT.legacy.title}
                        </h2>
                        <div className="max-w-2xl space-y-5 text-sm leading-7 text-on-surface-variant sm:space-y-6 sm:text-base sm:leading-8">
                            <p>
                                {ABOUT.legacy.paragraphs[0]}
                            </p>
                            <p>
                                {ABOUT.legacy.paragraphs[1]}
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:col-span-7 lg:gap-6">
                        {STATS.map((stat) => (
                            <StatCard key={stat.label} value={stat.value} label={stat.label} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
