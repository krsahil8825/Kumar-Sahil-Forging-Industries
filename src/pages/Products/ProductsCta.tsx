import { Link } from "react-router-dom";
import { CTA_LINKS } from "@/src/config/nav-links";
import { CATALOG_PATH } from "@/src/config/static-files";

export default function ProductsCta() {
    return (
        <section className="bg-surface-container py-20 px-6 sm:px-8">
            <div className="max-w-7xl mx-auto border border-outline-variant bg-white p-8 sm:p-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 industrial-grid">
                <div>
                    <h2 className="text-primary mb-3">Can't find a specific part?</h2>
                    <p className="text-on-surface-variant text-base sm:text-lg">
                        Our engineering team specializes in custom forged solutions for unique specifications.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full lg:w-auto">
                    <Link
                        to={CTA_LINKS.path}
                        className="bg-primary text-on-primary px-2 sm:px-8 py-4 font-bold uppercase tracking-widest text-xs sm:text-sm shadow-lg whitespace-nowrap text-center"
                    >
                        Consult an Engineer
                    </Link>
                    <a
                        href={CATALOG_PATH}
                        download
                        className="border border-outline text-on-surface px-2 sm:px-8 py-4 font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-surface-container-low transition-colors whitespace-nowrap text-center"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Download Catalog
                    </a>
                </div>
            </div>
        </section>
    );
}
