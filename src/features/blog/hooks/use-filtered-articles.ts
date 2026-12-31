import type { BlogListItem } from "../types/medium-article";
import { useSearchQuery } from "./use-search-query";

const normalize = (text: string) => text.toLowerCase().replaceAll(" ", "");

const matchesQuery = (article: BlogListItem, normalizedQuery: string) => {
  const normalizedTitle = normalize(article.title);
  const normalizedDescription = normalize(article.description ?? "");

  return (
    normalizedTitle.includes(normalizedQuery) ||
    normalizedDescription.includes(normalizedQuery)
  );
};

const searchArticles = (articles: BlogListItem[], query: string | null) => {
  if (!query) return articles;

  const normalizedQuery = normalize(query);
  return articles.filter((article) => matchesQuery(article, normalizedQuery));
};

export function useFilteredArticles(articles: BlogListItem[]) {
  const { query } = useSearchQuery();
  return searchArticles(articles, query);
}