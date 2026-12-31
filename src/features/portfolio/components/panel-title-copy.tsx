"use client";

import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

export function createHeadingUrl(id: string) {
  if (typeof window === "undefined") {
    return `#${id}`;
  }
  return `${window.location.origin}${window.location.pathname}#${id}`;
}

export function PanelTitleCopy({
  sectionId,
  className,
}: {
  sectionId: string;
  className?: string;
}) {
  return (
    <CopyButton
      className={cn(
        "absolute top-1/2 right-4 -translate-y-1/2 opacity-0 transition-opacity group-hover/panel-header:opacity-100 focus-visible:opacity-100",
        className
      )}
      getValue={() => createHeadingUrl(sectionId)}
      aria-label={`Copy link to section`}
    />
  );
}