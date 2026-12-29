import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { notes } from "@/content/notes";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://preyas-creative.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/visuals", "/notes", "/about", "/inquire"].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${BASE_URL}/work/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const noteRoutes = notes.map((n) => ({
    url: `${BASE_URL}/notes/${n.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...noteRoutes];
}
