import { SITE_INFO } from "@/config/site";
import { getMediumArticles } from "@/features/blog/data/medium-articles";
import { EXPERIENCES } from "@/features/portfolio/data/experiences";
import { PROJECTS } from "@/features/portfolio/data/projects";
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links";
import { TECH_STACK } from "@/features/portfolio/data/tech-stack";
import { USER } from "@/features/portfolio/data/user";

const articles = getMediumArticles();

const aboutText = `## About

${USER.about.trim()}

### Personal Information

- First Name: ${USER.firstName}
- Last Name: ${USER.lastName}
- Display Name: ${USER.displayName}
- Location: ${USER.address}${USER.website ? `\n- Website: ${USER.website}` : ""}

### Social Links

${SOCIAL_LINKS.map((item) => `- [${item.title}](${item.href})`).join("\n")}

### Tech Stack

${TECH_STACK.map((item) => `- [${item.title}](${item.href})`).join("\n")}\n`;

const experienceText = `## Experience

${EXPERIENCES.map((item) =>
  item.positions
    .map((position) => {
      const skills = position.skills?.map((skill) => skill).join(", ") || "N/A";
      return `### ${position.title} | ${item.companyName}\n\nDuration: ${position.employmentPeriod.start} - ${position.employmentPeriod.end || "Present"}\n\nSkills: ${skills}\n\n${position.description?.trim()}`;
    })
    .join("\n\n")
).join("\n\n")}
`;

const projectsText = `## Projects

${PROJECTS.map((item) => {
  const skills = `\n\nSkills: ${item.skills.join(", ")}`;
  const description = item.description ? `\n\n${item.description.trim()}` : "";
  return `### ${item.title}\n\nProject URL: ${item.link}${skills}${description}`;
}).join("\n\n")}
`;

const blogText = `## Blog (Medium)

${
  articles.length > 0
    ? articles
        .map(
          (item) =>
            `### ${item.title}\n\nURL: ${item.href}\n\n${item.description ?? ""}`
        )
        .join("\n\n")
    : "Coming soon."
}
`;

function getContent() {
  return `<SYSTEM>This document contains information about ${USER.displayName}'s professional profile and portfolio.</SYSTEM>

# ${USER.displayName}

${aboutText}

${experienceText}

${projectsText}

${blogText}

---

Site: ${SITE_INFO.url}
`;
}

export const dynamic = "force-static";

export async function GET() {
  return new Response(getContent(), {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
