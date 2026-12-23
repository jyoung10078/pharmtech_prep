import type { MetadataRoute } from "next";
import { publicPaths } from "@/lib/public-paths";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map(path => ({ url: new URL(path, siteOrigin).href }));
}
