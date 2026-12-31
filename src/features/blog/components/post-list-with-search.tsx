"use client";

import { useFilteredArticles } from "../hooks/use-filtered-articles";
import type { BlogListItem } from "../types/medium-article";
import { PostList } from "./post-list";

export function PostListWithSearch({ posts }: { posts: BlogListItem[] }) {
  const filteredPosts = useFilteredArticles(posts);
  return <PostList posts={filteredPosts} />;
}