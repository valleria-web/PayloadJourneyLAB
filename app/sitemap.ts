import type { MetadataRoute } from "next";
import { absoluteSiteUrl } from "@/config/site";
import { publicRoutePaths } from "@/content/routes";
import { papers } from "@/content/papers";
import { isIndexablePaper, paperPath } from "@/lib/paper-publication";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...publicRoutePaths, ...papers.filter(isIndexablePaper).map(paperPath)].map((path) => ({
    url: absoluteSiteUrl(path),
  }));
}
