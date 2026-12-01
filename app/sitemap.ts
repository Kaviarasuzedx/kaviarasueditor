import type { MetadataRoute } from "next";
import { isIndexableDeployment, pages, siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexableDeployment()) return [];
  return pages.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
