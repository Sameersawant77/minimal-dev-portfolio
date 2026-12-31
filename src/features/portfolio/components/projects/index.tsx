import { CollapsibleList } from "@/components/collapsible-list";

import { PROJECTS } from "../../data/projects";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleAnchor,
  PanelTitleSup,
} from "../panel";
import { PanelTitleCopy } from "../panel-title-copy";
import { ProjectItem } from "./project-item";

export function Projects() {
  return (
    <Panel id="projects">
      <PanelHeader>
        <PanelTitle asChild>
          <PanelTitleAnchor sectionId="projects">
            Projects
            <PanelTitleSup>({PROJECTS.length})</PanelTitleSup>
          </PanelTitleAnchor>
        </PanelTitle>
        <PanelTitleCopy sectionId="projects" />
      </PanelHeader>

      <CollapsibleList
        items={PROJECTS}
        max={4}
        renderItem={(item) => <ProjectItem project={item} />}
      />
    </Panel>
  );
}
