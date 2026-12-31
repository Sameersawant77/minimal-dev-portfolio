import Image from "next/image";

import { cn } from "@/lib/utils";

import { TECH_STACK } from "../data/tech-stack";
import type { TechStack } from "../types/tech-stack";
import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  PanelTitleAnchor,
} from "./panel";
import { PanelTitleCopy } from "./panel-title-copy";

const TECH_ICON_CLASS =
  "opacity-75 contrast-125 transition-opacity duration-200 group-hover/tech:opacity-100 dark:opacity-100 dark:brightness-0 dark:invert dark:contrast-200";

const STACK_GROUPS: { title: string; categories: string[] }[] = [
  { title: "Languages", categories: ["Language"] },
  { title: "Frontend", categories: ["Frontend"] },
  { title: "Backend", categories: ["Backend"] },
  { title: "Data", categories: ["Data"] },
  { title: "DevOps", categories: ["DevOps"] },
  { title: "Tools", categories: ["Tools"] },
  { title: "Blockchain", categories: ["Blockchain"] },
];

function TechBadge({ tech }: { tech: TechStack }) {
  return (
    <a
      href={tech.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group/tech inline-flex items-center gap-2 rounded-full border border-edge bg-background/80 py-1 pr-3 pl-1",
        "text-sm font-medium transition-[background-color,border-color] duration-200",
        "hover:border-foreground/25 hover:bg-accent2 focus-visible:border-foreground/25 focus-visible:bg-accent2 focus-visible:outline-none"
      )}
    >
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-foreground ring-1 ring-edge dark:bg-zinc-800">
        {tech.theme ? (
          <>
            <Image
              src={`/tech-stack-icons/${tech.key}-light.svg`}
              alt=""
              width={18}
              height={18}
              className={cn("hidden [html.light_&]:block", TECH_ICON_CLASS)}
              unoptimized
            />
            <Image
              src={`/tech-stack-icons/${tech.key}-dark.svg`}
              alt=""
              width={18}
              height={18}
              className={cn("hidden [html.dark_&]:block", TECH_ICON_CLASS)}
              unoptimized
            />
          </>
        ) : (
          <Image
            src={`/tech-stack-icons/${tech.key}.svg`}
            alt=""
            width={18}
            height={18}
            className={TECH_ICON_CLASS}
            unoptimized
          />
        )}
      </span>
      {tech.title}
    </a>
  );
}

export function TeckStack() {
  const grouped = STACK_GROUPS.map((group) => ({
    ...group,
    items: TECH_STACK.filter((tech) =>
      tech.categories.some((c) => group.categories.includes(c))
    ),
  })).filter((group) => group.items.length > 0);

  return (
    <Panel id="stack">
      <PanelHeader>
        <PanelTitle asChild>
          <PanelTitleAnchor sectionId="stack">Stack</PanelTitleAnchor>
        </PanelTitle>
        <PanelTitleCopy sectionId="stack" />
      </PanelHeader>

      <PanelContent className="space-y-8">
        {grouped.map((group, index) => (
          <div key={group.title} className="space-y-3">
            <h3 className="flex items-baseline gap-3 font-mono text-sm text-muted-foreground">
              <span className="text-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((tech) => (
                <li key={tech.key}>
                  <TechBadge tech={tech} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </PanelContent>
    </Panel>
  );
}