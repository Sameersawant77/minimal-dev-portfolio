import { Markdown } from "@/components/markdown";
import { ProseMono } from "@/components/ui/typography";
import { USER } from "@/features/portfolio/data/user";

import {
  Panel,
  PanelContent,
  PanelHeader,
  PanelTitle,
  PanelTitleAnchor,
} from "./panel";
import { PanelTitleCopy } from "./panel-title-copy";

export function About() {
  return (
    <Panel id="about">
      <PanelHeader>
        <PanelTitle asChild>
          <PanelTitleAnchor sectionId="about">About</PanelTitleAnchor>
        </PanelTitle>
        <PanelTitleCopy sectionId="about" />
      </PanelHeader>

      <PanelContent>
        <ProseMono>
          <Markdown>{USER.about}</Markdown>
        </ProseMono>
      </PanelContent>
    </Panel>
  );
}
