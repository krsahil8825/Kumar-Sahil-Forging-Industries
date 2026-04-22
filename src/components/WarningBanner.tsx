import { useState } from "react";
import { X } from "lucide-react";

export default function WarningBanner() {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) {
        return null;
    }

    return (
        <>
            <div className="fixed top-16 left-0 right-0 z-40 border-b border-amber-300 bg-amber-50/95 text-amber-950 backdrop-blur-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
                    <p className="text-sm font-medium">
                        This website is for demonstration purposes only and should not be considered a real service.
                    </p>

                    <button
                        type="button"
                        onClick={() => setIsVisible(false)}
                        aria-label="Dismiss demo warning"
                        className="shrink-0 rounded-full p-1.5 transition hover:bg-amber-100"
                    >
                        <X size={18} />
                    </button>
                </div>
            </div>

            <div aria-hidden="true" className="h-12" />
        </>
    );
}