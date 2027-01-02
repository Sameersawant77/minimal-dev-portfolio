# Sameer Sawant — Developer Portfolio

Personal portfolio site built with Next.js. It highlights work experience, projects, tech stack, and blog links (Medium).

**Live site:** [sameer-sawant-portfolio.vercel.app](https://sameer-sawant-portfolio.vercel.app)  
**Repository:** [github.com/Sameersawant77/minimal-dev-portfolio](https://github.com/Sameersawant77/minimal-dev-portfolio)

## Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- TypeScript, pnpm

## Features

- Light / dark theme
- Portfolio sections: overview, about, stack, experience, projects, GitHub activity
- Medium articles as external blog posts (new tab)
- SEO: metadata, sitemap, robots, JSON-LD
- Optional PostHog analytics (with consent)

## Local development

Requires Node.js 22+ and [pnpm](https://pnpm.io/).

```bash
git clone https://github.com/Sameersawant77/minimal-dev-portfolio.git
cd minimal-dev-portfolio
pnpm install
cp .env.example .env.local
```

Set `APP_URL=http://localhost:1408` in `.env.local`, then:

```bash
pnpm dev
```

Open [http://localhost:1408](http://localhost:1408).

Other commands:

```bash
pnpm build          # production build
pnpm preview        # build + serve on :1408
pnpm check-types    # TypeScript
pnpm lint           # ESLint
```

See [DEVELOPMENT.md](./DEVELOPMENT.md) for registry tooling and environment variables.

## Customize content

| Area | Path |
|------|------|
| Profile, jobs, contact | `src/features/portfolio/data/user.ts` |
| Experience | `src/features/portfolio/data/experiences.ts` |
| Projects | `src/features/portfolio/data/projects.ts` |
| Tech stack | `src/features/portfolio/data/tech-stack.ts` |
| Medium posts | `src/features/blog/data/medium-articles.ts` |
| Site name, GitHub repo | `src/config/site.ts` |
| Images | `public/images/` (banner, avatar, OG) |

Encoded email and phone in `user.ts` use base64; replace with your values.

## Deploy

Works on [Vercel](https://vercel.com), [Netlify](https://www.netlify.com), or any Node host that runs `pnpm build` / `next start`.

Set **`APP_URL`** to your public URL (e.g. `https://sameer-sawant-portfolio.vercel.app`) in the hosting dashboard. Wrong `APP_URL` breaks canonical URLs, sitemap, and RSS links.

Optional: `GITHUB_API_TOKEN` for contribution graph API limits.

## Tech stack icons

```bash
pnpm icons:tech-stack
```

Downloads icons into `public/tech-stack-icons/` (needs network).

## License

This project is [MIT licensed](./LICENSE). The codebase started from an open-source portfolio template; portfolio content and branding are personal.