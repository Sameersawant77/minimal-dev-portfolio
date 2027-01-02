import type { Registry } from "shadcn/schema";

import { blocks } from "./registry-blocks";
import { components } from "./registry-components";
import { examples } from "./registry-examples";
import { hook } from "./registry-hook";
import { lib } from "./registry-lib";

const appUrl =
  process.env.APP_URL || "https://sameer-sawant-portfolio.vercel.app";

export const registry = {
  name: "minimal-dev-portfolio",
  homepage: `${appUrl}/components`,
  items: [
    ...lib,
    ...hook,
    ...components,
    ...blocks,

    // Internal use only
    ...examples,
  ],
} satisfies Registry;
