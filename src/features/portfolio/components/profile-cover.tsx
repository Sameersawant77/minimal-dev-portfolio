import Image from "next/image";

import { BrandContextMenu } from "@/components/brand-context-menu";
import { cn } from "@/lib/utils";

export function ProfileCover() {
  return (
    <BrandContextMenu>
      <div
        id="js-cover-mark"
        className={cn(
          "relative aspect-2/1 overflow-hidden border-x border-edge bg-zinc-200 select-none sm:aspect-3/1",
          "screen-line-before screen-line-after before:-top-px after:-bottom-px",
          "dark:bg-zinc-900"
        )}
      >
        <Image
          src="/images/banner.jpg"
          alt=""
          fill
          className={cn(
            "object-cover object-center",
            "contrast-[1.06] saturate-[0.95]",
            "dark:brightness-[0.88] dark:contrast-[1.02]"
          )}
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          quality={90}
          unoptimized
        />
        <div
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/8 dark:ring-foreground/12"
          aria-hidden
        />
      </div>
    </BrandContextMenu>
  );
}