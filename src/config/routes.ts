export type AppRouteKey =
    | "home"
    | "products"
    | "about"
    | "contact"
    | "privacyPolicy"
    | "termsOfService"
    | "isoCertifications"
    | "support";

export interface AppRoute {
    key: AppRouteKey;
    path: string;
}

export const APP_ROUTES: AppRoute[] = [
    { key: "home", path: "/" },
    { key: "products", path: "/products" },
    { key: "about", path: "/about" },
    { key: "contact", path: "/contact" },
    { key: "privacyPolicy", path: "/privacy-policy" },
    { key: "termsOfService", path: "/terms-of-service" },
    { key: "isoCertifications", path: "/iso-certifications" },
    { key: "support", path: "/support" },
];

export const SITEMAP_ROUTES = APP_ROUTES.map(({ path }) => ({
    url: path,
}));