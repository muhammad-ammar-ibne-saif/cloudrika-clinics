import type { MetadataRoute } from "next";
import { PRIVACY_DRAFT } from "@/lib/privacy";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const routes = ["", "/book", "/contact", "/about", "/pilot", "/faq", "/integrations", "/case-studies", ...services.map(({ slug }) => `/${slug}`), ...(PRIVACY_DRAFT ? [] : ["/privacy"])];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
