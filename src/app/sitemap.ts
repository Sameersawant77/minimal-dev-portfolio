import type { MetadataRoute } from "next";

import { SITE_INFO } from "@/config/site";
import { getMediumArticles } from "@/features/blog/data/medium-articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getMediumArticles().map((article) => ({
    url: article.href,
    lastModified: new Date(article.publishedAt).toISOString(),
  }));

  const routes = ["", "/blog"].map((route) => ({
    url: `${SITE_INFO.url}${route}`,
    lastModified: new Date().toISOString(),
  }));

  return [...routes, ...articles];
}