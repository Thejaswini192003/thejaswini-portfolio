import type { MetadataRoute } from "next";
import { content } from "@/lib/content";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thejaswinisv.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/projects", "/skills", "/about", "/contact", "/assistant"];
  const projects = content.projects.map((p) => `/projects/${p.slug}`);
  const skills = content.skills.map((s) => `/skills/${s.slug}`);
  return [...routes, ...projects, ...skills].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
  }));
}
