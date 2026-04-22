import { Helmet } from "react-helmet-async";
import { SITE } from "@/src/config/site-config";

type SeoType = "website" | "article" | "profile";

interface SEOProps {
    title: string;
    description: string;
    path?: string;
    keywords?: string[];
    image?: string;
    type?: SeoType;
    twitterCard?: "summary" | "summary_large_image";
    noIndex?: boolean;
    modifiedTime?: string;
    jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

const DEFAULT_KEYWORDS = [
    "forging industry",
    "steel forging manufacturer",
    "industrial forged components",
    "precision forged parts",
    "Kumar Sahil Forging Industries",
    "ISO certified forging company",
    "custom forged steel components",
    "industrial manufacturing India",
];

function normalizeToAbsoluteUrl(value: string, origin: string): string {
    if (/^https?:\/\//i.test(value)) {
        return value;
    }

    if (value.startsWith("/")) {
        return `${origin}${value}`;
    }

    return `${origin}/${value}`;
}

export default function SEO({
    title,
    description,
    path = "/",
    keywords = DEFAULT_KEYWORDS,
    image,
    type = "website",
    twitterCard = "summary_large_image",
    noIndex = false,
    modifiedTime,
    jsonLd,
}: SEOProps) {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://example.com";
    const canonicalUrl = normalizeToAbsoluteUrl(path, origin);
    const imageUrl = image ? normalizeToAbsoluteUrl(image, origin) : undefined;
    const pageTitle = `${title} | ${SITE.name}`;
    const robotsContent = noIndex ? "noindex, nofollow" : "index, follow";

    return (
        <Helmet prioritizeSeoTags>
            <html lang="en" />

            <title>{pageTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords.join(", ")} />
            <meta name="robots" content={robotsContent} />
            <link rel="canonical" href={canonicalUrl} />

            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={SITE.name} />
            <meta property="og:title" content={pageTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonicalUrl} />
            {imageUrl ? <meta property="og:image" content={imageUrl} /> : null}

            <meta name="twitter:card" content={twitterCard} />
            <meta name="twitter:title" content={pageTitle} />
            <meta name="twitter:description" content={description} />
            {imageUrl ? <meta name="twitter:image" content={imageUrl} /> : null}
            {modifiedTime ? <meta property="article:modified_time" content={modifiedTime} /> : null}

            {jsonLd
                ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).map((schema, index) => (
                      <script key={index} type="application/ld+json">
                          {JSON.stringify(schema)}
                      </script>
                  ))
                : null}
        </Helmet>
    );
}
