import type { MetadataRoute } from "next";
import { nav, siteUrl } from "@/content/profile";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));
}
