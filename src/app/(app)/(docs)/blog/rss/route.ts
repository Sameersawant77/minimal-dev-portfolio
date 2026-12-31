import { SITE_INFO } from "@/config/site";
import { getMediumArticles } from "@/features/blog/data/medium-articles";

export const dynamic = "force-static";

function escapeXml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function GET() {
  const articles = getMediumArticles();

  const itemsXml = articles
    .map(
      (article) =>
        `<item>
          <title>${escapeXml(article.title)}</title>
          <link>${escapeXml(article.href)}</link>
          <description>${escapeXml(article.description || "")}</description>
          <pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
        </item>`
    )
    .join("\n");

  const rssFeed = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title>Blog | ${escapeXml(SITE_INFO.name)}</title>
      <link>${SITE_INFO.url}</link>
      <description>${escapeXml(SITE_INFO.description)}</description>
      ${itemsXml}
    </channel>
  </rss>`;

  return new Response(rssFeed, {
    headers: {
      "Content-Type": "text/xml",
    },
  });
}