import type {
  BlogListItem,
  MediumArticle,
} from "@/features/blog/types/medium-article";

export const MEDIUM_ARTICLES: MediumArticle[] = [
  // {
  //   title: "My article title",
  //   url: "https://medium.com/@your-handle/my-article-slug",
  //   publishedAt: "2026-01-15",
  //   description: "Optional one-line summary shown on the blog card.",
  //   image: "/images/blog/my-article-cover.png",
  // },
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