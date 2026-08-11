import type { MetadataRoute } from "next";

import { services } from "@/lib/services";
import { absoluteUrl, href, LOCALES, ROUTES, type RouteKey } from "@/lib/site";

/**
 * Sitemap con alternates hreflang por URL.
 *
 * Next lo escribe como /sitemap.xml durante `next build` con output:'export'.
 * Cada entrada declara sus versiones en en y es, que es lo que Google usa
 * para no tratarlas como contenido duplicado.
 */
// Requerido con output:'export' — le dice a Next que genere el XML en build
// en vez de tratarlo como route handler dinamica.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  const staticRoutes = Object.keys(ROUTES) as RouteKey[];

  const alternatesFor = (path: (locale: (typeof LOCALES)[number]) => string) => ({
    languages: Object.fromEntries(
      LOCALES.map((l) => [l, absoluteUrl(path(l))]),
    ) as Record<string, string>,
  });

  for (const locale of LOCALES) {
    for (const route of staticRoutes) {
      entries.push({
        url: absoluteUrl(href(locale, route)),
        lastModified,
        changeFrequency: route === "home" ? "weekly" : "monthly",
        priority:
          route === "home" ? 1 : route === "services" ? 0.9 : 0.7,
        alternates: alternatesFor((l) => href(l, route)),
      });
    }

    for (const service of services) {
      entries.push({
        url: absoluteUrl(href(locale, "services", service.slug)),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: alternatesFor((l) => href(l, "services", service.slug)),
      });
    }
  }

  return entries;
}
