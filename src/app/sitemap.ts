import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/services/structural-carpentry",
    "/services/steel-beams-installation",
    "/services/internal-carpentry",
    "/services/doors-decks-pergolas",
    "/gallery",
    "/about",
    "/contact",
  ];

  return staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority:
      route === ""
        ? 1.0
        : route.startsWith("/services/") && route !== "/services"
          ? 0.8
          : 0.9,
  }));
}
