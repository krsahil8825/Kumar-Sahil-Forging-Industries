import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SitemapStream, streamToPromise } from "sitemap";

import { SITEMAP_ROUTES } from "../src/config/routes";
import { SITE } from "../src/config/site-config";

const BASE_URL = SITE.url;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generateSitemap() {
    const sitemap = new SitemapStream({ hostname: BASE_URL });

    SITEMAP_ROUTES.forEach((route) => {
        sitemap.write(route);
    });

    sitemap.end();

    const data = await streamToPromise(sitemap);
    const outputPath = path.resolve(__dirname, "../public/sitemap.xml");

    fs.writeFileSync(outputPath, data.toString());
    console.log(`Sitemap generated at ${outputPath}`);
}

generateSitemap().catch((error) => {
    console.error("Failed to generate sitemap", error);
    process.exitCode = 1;
});