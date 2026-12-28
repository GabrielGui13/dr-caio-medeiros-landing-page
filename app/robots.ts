import type { MetadataRoute } from "next";

import { routes } from "@/config/navigation";
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/design-system", routes.bookingConfirmation],
    },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
