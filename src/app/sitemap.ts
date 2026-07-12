import type { MetadataRoute } from "next";
import { content } from "@/lib/content";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thejaswinisv.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "", "/browse", "/player", "/projects", "/skills",
    "/analyzer", "/dashboard", "/about", "/community", "/contact",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const dynamicRoutes = [
    ...content.projects.map((p) => `/projects/${p.slug}`),
    ...content.skills.map((s) => `/skills/${s.slug}`),
    ...content.experience.map((e) => `/browse/experience/${e.slug}`),
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
