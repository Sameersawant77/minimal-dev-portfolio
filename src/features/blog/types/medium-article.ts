export type MediumArticle = {
  title: string;
  /** Full Medium article URL; opens in a new browser tab. */
  url: string;
  /** ISO date string (YYYY-MM-DD) used for sorting and display. */
  publishedAt: string;
  description?: string;
  image?: string;
  pinned?: boolean;
  new?: boolean;
};

export type BlogListItem = {
  id: string;
  title: string;
  description?: string;
  publishedAt: string;
  href: string;
  image?: string;
  pinned?: boolean;
  new?: boolean;
  openInNewTab?: boolean;
};