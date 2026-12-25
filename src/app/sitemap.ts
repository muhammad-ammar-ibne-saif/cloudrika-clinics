import type { MetadataRoute } from "next";
import { PRIVACY_DRAFT } from "@/lib/privacy";
import { site } from "@/lib/site";

const routes = ["", "/book", "/contact", ...(PRIVACY_DRAFT ? [] : ["/privacy"])];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
