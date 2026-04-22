import { useEffect, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WarningBanner from "@/src/components/WarningBanner";

// ==============================
// Lazy Pages
// ==============================
const Home = lazy(() => import("./pages/Home/Home"));
const Products = lazy(() => import("./pages/Products/Products"));
const About = lazy(() => import("./pages/About/About"));
const Contact = lazy(() => import("./pages/Contact/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const ISOCertifications = lazy(() => import("./pages/ISOCertifications"));
const Support = lazy(() => import("./pages/Support"));

// ==============================
// Scroll To Top
// ==============================
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth", // smoother UX
        });
    }, [pathname]);

    return null;
}

// ==============================
// Loading Spinner
// ==============================
function PageLoader() {
    return (
        <div className="w-full min-h-[60vh] flex flex-col items-center justify-center bg-surface">
            <div className="relative">
                <div className="w-14 h-14 border-4 border-primary/20 rounded-full"></div>
                <div className="w-14 h-14 border-4 border-transparent border-t-primary rounded-full animate-spin absolute top-0 left-0"></div>
            </div>

            <span className="mt-4 font-label text-xs uppercase tracking-widest text-primary">Loading...</span>
        </div>
    );
}

// ==============================
// Route Wrapper
// ==============================
// This ensures loader shows properly per route
function AppRoutes() {
    return (
        <Suspense fallback={<PageLoader />}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />
                <Route path="/iso-certifications" element={<ISOCertifications />} />
                <Route path="/support" element={<Support />} />
            </Routes>
        </Suspense>
    );
}

// ==============================
// Main App
// ==============================
export default function App() {
    return (
        <Router>
            <ScrollToTop />

            <div className="min-h-screen flex flex-col bg-surface">
                {/* Navbar always visible */}
                <Navbar />

                <WarningBanner />

                {/* Main Content */}
                <main className="grow pt-16">
                    <AppRoutes />
                </main>

                {/* Footer always visible */}
                <Footer />
            </div>
        </Router>
    );
}
