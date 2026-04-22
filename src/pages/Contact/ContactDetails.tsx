import { motion } from "motion/react";
import { MapPin, Phone, Mail } from "lucide-react";
import contactMapImage from "@/src/assets/images/contact/contact-map.jpg";
import { CONTACT } from "@/src/config/site-config";
import OptimizedImage from "@/src/components/OptimizedImage";

const iconByType = {
    address: MapPin,
    phone: Phone,
    email: Mail,
} as const;

type InquiryPoint = (typeof CONTACT.inquiryPoints)[number];
type RegionalHub = (typeof CONTACT.regionalHubs)[number];

function InquiryPointItem({ info }: { info: InquiryPoint }) {
    const Icon = iconByType[info.type];

    return (
        <div className="flex items-start gap-4 sm:gap-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-surface-container text-primary shrink-0">
                <Icon size={20} className="sm:w-6 sm:h-6" />
            </div>

            <div className="min-w-0">
                <p className="font-label text-[10px] sm:text-xs md:text-sm uppercase text-on-surface-variant mb-1 sm:mb-2 font-bold tracking-widest">
                    {info.title}
                </p>

                <p
                    className={`whitespace-pre-line wrap-break-word leading-relaxed text-[12px] sm:text-base md:text-lg ${
                        info.highlight ? "text-primary font-bold text-base sm:text-lg" : "text-on-surface-variant"
                    }`}
                >
                    {info.desc}
                </p>
            </div>
        </div>
    );
}

function RegionalHubItem({ region }: { region: RegionalHub }) {
    return (
        <div>
            <p className="font-label text-[10px] sm:text-xs tracking-widest uppercase text-primary font-black mb-1 sm:mb-2">
                {region.region}
            </p>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">{region.address}</p>
        </div>
    );
}

export default function ContactDetails() {
    return (
        <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8">
            {/* Inquiry Center */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-outline-variant p-6 sm:p-8 lg:p-10"
            >
                <h2 className="text-primary mb-6 sm:mb-8 lg:mb-10 text-2xl sm:text-3xl">Inquiry Center</h2>

                <div className="space-y-6 sm:space-y-8 lg:space-y-10">
                    {CONTACT.inquiryPoints.map((info) => (
                        <InquiryPointItem key={info.title} info={info} />
                    ))}
                </div>
            </motion.div>

            {/* Regional Hubs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-surface-container-low border border-outline-variant p-6 sm:p-8 lg:p-10"
            >
                <h3 className="text-primary mb-4 sm:mb-6 text-lg sm:text-xl">Regional Logistics Hubs</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    {CONTACT.regionalHubs.map((region) => (
                        <RegionalHubItem key={region.region} region={region} />
                    ))}
                </div>
            </motion.div>

            {/* Map Section */}
            <div className="relative w-full h-55 sm:h-65 lg:aspect-video border border-outline-variant grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden group">
                <OptimizedImage
                    src={contactMapImage}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    alt="Facility map style"
                />

                <div className="absolute inset-0 bg-primary/10" />

                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white px-3 py-1.5 sm:px-4 sm:py-2 border border-outline-variant text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-primary shadow-xl">
                    {CONTACT.mapLabel}
                </div>
            </div>
        </div>
    );
}
