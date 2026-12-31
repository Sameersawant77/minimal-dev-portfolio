import React from "react";

import { EXPERIENCES } from "../../data/experiences";
import { Panel, PanelHeader, PanelTitle, PanelTitleAnchor } from "../panel";
import { PanelTitleCopy } from "../panel-title-copy";
import { ExperienceItem } from "./experience-item";

export function Experiences() {
  return (
    <Panel id="experience">
      <PanelHeader>
        <PanelTitle asChild>
          <PanelTitleAnchor sectionId="experience">Experience</PanelTitleAnchor>
        </PanelTitle>
        <PanelTitleCopy sectionId="experience" />
      </PanelHeader>

      <div className="pr-2 pl-4">
        {EXPERIENCES.map((experience) => (
          <ExperienceItem key={experience.id} experience={experience} />
        ))}
      </div>
    </Panel>
  );
}
