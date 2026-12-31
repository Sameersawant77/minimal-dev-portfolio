# Development

This guide covers local setup and optional registry workflows.

## Prerequisites

- [Node.js](https://nodejs.org/) 22.x (see `package.json` engines)
- [pnpm](https://pnpm.io/)
- [Git](https://git-scm.com/)

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sameersawant77/minimal-dev-portfolio.git
cd minimal-dev-portfolio
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Environment variables

```bash
cp .env.example .env.local
```

At minimum for local dev:

```bash
APP_URL=http://localhost:1408
```

See `.env.example` for registry, GitHub API, PostHog, and DMCA options.

### 4. Run the dev server

```bash
pnpm dev
```

App runs at [http://localhost:1408](http://localhost:1408).

## Production build

```bash
pnpm build
NODE_ENV=production pnpm start
```

Or `pnpm preview` to build and serve on port 1408.

## Registry (optional)

The repo still includes the upstream **shadcn registry** layout (`src/registry/`, `public/r/`). Components are not exposed on the public portfolio routes, but you can rebuild the registry if you extend it:

```bash
pnpm registry:build
```

Docs: [shadcn Registry](https://ui.shadcn.com/docs/registry)

> Components target Tailwind CSS v4 and React 19.

## Tech stack icons

```bash
pnpm icons:tech-stack
```