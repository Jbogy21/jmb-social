import type { MetadataRoute } from "next";
import { SERVICES } from "@/components/site/site";
import { siteConfig, projects } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string, priority: number) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
  });
  return [
    at("", 1),
    at("/creative", 0.9), // Creative, PR and photography lead
    at("/services", 0.9),
    at("/local-business", 0.8),
    at("/work", 0.8),
    at("/about", 0.7),
    at("/faq", 0.6),
    at("/contact", 0.8),
    at("/privacy", 0.3),
    ...SERVICES.map((s) => at(`/services/${s.slug}`, 0.7)),
    ...projects.map((p) => at(`/work/${p.slug}`, 0.6)),
  ];
}
