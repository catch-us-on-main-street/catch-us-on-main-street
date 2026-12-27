import type { MetadataRoute } from "next";
import { servicePages } from "./_components/site-info";
import { SITE_URL } from "./_components/site-url";

// Every public page. /partners is left out while it only says "Coming Soon"; add it here when
// Jennifer's partner content is in. `npm run test:build` fails if a new page is missing.
const routes = [
  "",
  "/services",
  ...servicePages.map(({ slug }) => `/services/${slug}`),
  "/how-we-work",
  "/about",
  "/resources",
  "/faq",
  "/start-here",
  "/policies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${SITE_URL}${route}` }));
}
