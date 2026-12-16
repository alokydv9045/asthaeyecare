import { MetadataRoute } from "next";
import { CLINIC_INFO } from "@/config/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/gallery",
    "/appointment",
    "/contact",
    "/faq",
  ];

  return routes.map((route) => ({
    url: `${CLINIC_INFO.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
