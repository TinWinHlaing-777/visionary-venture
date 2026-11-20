import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { seoConfig } from "@/config/seo";

export function createPageMetadata(title: string, path: string): Metadata {
  const url = siteConfig.url ? new URL(path, siteConfig.url) : undefined;
  return {
    title,
    description: siteConfig.description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title,
      description: siteConfig.description,
      siteName: siteConfig.name,
      type: "website",
      images: siteConfig.url
        ? [{ url: new URL("/opengraph-image", siteConfig.url) }]
        : [],
      ...(url ? { url } : {}),
    },
    twitter: {
      card: siteConfig.url ? "summary_large_image" : "summary",
      title,
      description: siteConfig.description,
      images: siteConfig.url
        ? [new URL("/opengraph-image", siteConfig.url)]
        : [],
    },
    robots: { index: seoConfig.indexable, follow: seoConfig.indexable },
  };
}
