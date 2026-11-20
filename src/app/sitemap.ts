import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { seoConfig } from "@/config/seo";
import { navigation } from "@/config/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.url || !seoConfig.indexable) return [];
  return navigation.map((item) => ({
    url: new URL(item.href, siteConfig.url).href,
  }));
}
