import { SITE_INFO } from "@/config/site";
import { getMediumArticles } from "@/features/blog/data/medium-articles";
import { USER } from "@/features/portfolio/data/user";

const articles = getMediumArticles();

const blogSection =
  articles.length > 0
    ? articles
        .map(
          (item) =>
            `- [${item.title}](${item.href}): ${item.description ?? ""}`
        )
        .join("\n")
    : "- (No Medium articles listed yet.)";

const content = `# ${USER.displayName}

> ${SITE_INFO.description}

- [About](${SITE_INFO.url}/about.md): Bio, tech stack, and contact links.
- [Experience](${SITE_INFO.url}/experience.md): Work history and education.
- [Projects](${SITE_INFO.url}/projects.md): Selected personal and professional projects.

## Blog (Medium)

${blogSection}
`;

export const dynamic = "force-static";

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}