import type { MetadataRoute } from "next";
import { notes } from "@/data/notes";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    "/about",
    "/writing",
    "/contact",
    ...projects.map(project => `/work/${project.slug}`),
    ...notes.map(note => `/writing/${note.slug}`),
  ];
  return paths.map(path => ({
    url: `${site.url}${path}/`,
    changeFrequency: "monthly" as const,
    priority: path ? 0.7 : 1,
  }));
}
