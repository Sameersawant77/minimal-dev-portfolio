import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

import { Button } from "@/components/ui/button";
import { PostItem } from "@/features/blog/components/post-item";
import { getMediumArticles } from "@/features/blog/data/medium-articles";

import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleAnchor,
  PanelTitleSup,
} from "./panel";
import { PanelTitleCopy } from "./panel-title-copy";

export function Blog() {
  const articles = getMediumArticles();

  return (
    <Panel id="blog">
      <PanelHeader>
        <PanelTitle asChild>
          <PanelTitleAnchor sectionId="blog">
            Blog
            <PanelTitleSup>({articles.length})</PanelTitleSup>
          </PanelTitleAnchor>
        </PanelTitle>
        <PanelTitleCopy sectionId="blog" />
      </PanelHeader>

      <div className="relative py-4">
        {articles.length > 0 ? (
          <>
            <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
              <div className="border-r border-edge"></div>
              <div className="border-l border-edge"></div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {articles.slice(0, 4).map((post) => (
                <PostItem key={post.id} post={post} />
              ))}
            </div>
          </>
        ) : (
          <div className="screen-line-before screen-line-after mx-4 p-4">
            <p className="font-mono text-sm text-muted-foreground">
              Coming soon.
            </p>
          </div>
        )}
      </div>

      <div className="screen-line-before flex justify-center py-2">
        <Button variant="default" className="group/all-posts" asChild>
          <Link href="/blog">
            All Posts
            <ArrowRightIcon className="transition-transform group-hover/all-posts:translate-x-0.5" />
          </Link>
        </Button>
      </div>
    </Panel>
  );
}