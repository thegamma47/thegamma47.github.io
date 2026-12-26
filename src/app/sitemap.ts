import type { MetadataRoute } from "next";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/about", "/experience", "/writing", "/resume", "/contact"];
  return [...pages, ...PROJECTS.map((p) => `/projects/${p.slug}`)].map((path) => ({
    url: `${PROFILE.domain}${path}`,
  }));
}
