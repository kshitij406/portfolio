import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/experience", "/about", "/contact"].map((p) => ({ url: `${SITE}${p}` }));
  return [...pages, ...PROJECTS.map((p) => ({ url: `${SITE}/work/${p.slug}`, images: [`${SITE}${p.image}`] }))];
}
