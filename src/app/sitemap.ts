import type { MetadataRoute } from "next";
import { projects } from "@/data/portfolio";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/projects",
    "/resume",
    "/contact",
    "/photo",
    ...projects.map((p) => `/projects/${p.slug}`),
  ].map((path) => ({ url: `https://www.albertzhang.dev${path}` }));
}
