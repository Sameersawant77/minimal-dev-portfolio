import type {
  BlogListItem,
  MediumArticle,
} from "@/features/blog/types/medium-article";

export const MEDIUM_ARTICLES: MediumArticle[] = [
  {
    title: "Production Grade Observability for Java Developers",
    url: "https://medium.com/@sawantsameer666/8a1870190803",
    publishedAt: "2027-01-02",
    description: "How I learned to balance sampling cost, on-demand debugging, and the patterns enterprises actually ship.",
    image: "/images/blog/observability.jpg",
  },
];

function toListItem(article: MediumArticle, index: number): BlogListItem {
  return {
    id: `medium-${index}-${article.publishedAt}`,
    title: article.title,
    description: article.description,
    publishedAt: article.publishedAt,
    href: article.url,
    image: article.image,
    pinned: article.pinned,
    new: article.new,
    openInNewTab: true,
  };
}

export function getMediumArticles(): BlogListItem[] {
  return [...MEDIUM_ARTICLES]
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return (
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    })
    .map(toListItem);
}