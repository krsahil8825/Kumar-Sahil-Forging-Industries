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
    sitemapPriority: number;
}

export const APP_ROUTES: AppRoute[] = [
    { key: "home", path: "/", sitemapPriority: 1.0 },
    { key: "products", path: "/products", sitemapPriority: 0.9 },
    { key: "about", path: "/about", sitemapPriority: 0.8 },
    { key: "contact", path: "/contact", sitemapPriority: 0.8 },
    { key: "privacyPolicy", path: "/privacy-policy", sitemapPriority: 0.5 },
    { key: "termsOfService", path: "/terms-of-service", sitemapPriority: 0.5 },
    { key: "isoCertifications", path: "/iso-certifications", sitemapPriority: 0.7 },
    { key: "support", path: "/support", sitemapPriority: 0.7 },
];

export const SITEMAP_ROUTES = APP_ROUTES.map(({ path, sitemapPriority }) => ({
    url: path,
    priority: sitemapPriority,
}));