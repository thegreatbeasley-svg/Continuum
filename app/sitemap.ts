import type { MetadataRoute } from "next";
import { siteUrl } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: new URL("/", siteUrl).toString(), changeFrequency: "monthly", priority: 1 }];
}
