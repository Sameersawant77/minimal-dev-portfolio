import React from "react";

import { SOCIAL_LINKS } from "../../data/social-links";
import { HandwrittenArrow, HandwrittenNote } from "../handwritten-note";
import { Panel } from "../panel";
import { SocialLinkItem } from "./social-link-item";

export function SocialLinks() {
  return (
    <Panel id="social">
      <h2 className="sr-only">Social Links</h2>

      <div className="relative">
        <div className="pointer-events-none absolute top-6 left-[-5.5rem] hidden flex-col items-start gap-1 xl:flex">
          <HandwrittenArrow className="size-14 -rotate-6" />
          <HandwrittenNote className="max-w-24">follow me</HandwrittenNote>
        </div>

        <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
          <div className="border-r border-edge"></div>
          <div className="border-l border-edge"></div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SOCIAL_LINKS.map((link, index) => {
            return <SocialLinkItem key={index} {...link} />;
          })}
        </div>
      </div>
    </Panel>
  );
}