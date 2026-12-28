import type { MetadataRoute } from "next";

import { routes } from "@/config/navigation";
import { site } from "@/config/site";

/* Páginas públicas. /design-system e /agendar/confirmacao ficam de fora. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [routes.home, routes.about, routes.services, routes.contact, routes.booking].map(
    (path) => ({
      url: new URL(path, site.url).toString(),
      changeFrequency: "monthly" as const,
      priority: path === routes.home ? 1 : 0.8,
    }),
  );
}
