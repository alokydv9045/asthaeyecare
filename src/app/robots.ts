import { MetadataRoute } from "next";
import { CLINIC_INFO } from "@/config/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/login", "/api/"],
    },
    sitemap: `${CLINIC_INFO.siteUrl}/sitemap.xml`,
  };
}
