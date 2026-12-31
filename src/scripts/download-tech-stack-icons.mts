import fs from "fs";
import https from "https";
import path from "path";

const OUT_DIR = path.join(process.cwd(), "public/tech-stack-icons");
const SI = "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons";

/** Portfolio `key` → Simple Icons slug */
const SIMPLE_ICONS: Record<string, string> = {
  java: "openjdk",
  js: "javascript",
  typescript: "typescript",
  solidity: "solidity",
  springboot: "springboot",
  react: "react",
  angular: "angular",
  nodejs: "nodedotjs",
  express: "express",
  tailwindcss: "tailwindcss",
  bootstrap: "bootstrap",
  postgresql: "postgresql",
  mysql: "mysql",
  mongodb: "mongodb",
  prisma: "prisma",
  kafka: "apachekafka",
  docker: "docker",
  kubernetes: "kubernetes",
  git: "git",
  postman: "postman",
  hibernate: "hibernate",
  tomcat: "apachetomcat",
  shadcnui: "shadcnui",
};

const ICONIFY_URLS: Record<string, string> = {
  aws: "https://api.iconify.design/simple-icons/amazonwebservices.svg",
  ibm: "https://api.iconify.design/simple-icons/ibm.svg",
  hardhat: "https://api.iconify.design/lucide/hard-hat.svg",
};

function letterIconSvg(label: string): string {
  const fontSize = label.length > 2 ? 7 : 9;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img"><rect width="32" height="32" rx="6" fill="#18181b"/><text x="16" y="21" text-anchor="middle" fill="#fafafa" font-size="${fontSize}" font-family="ui-monospace, monospace" font-weight="600">${label}</text></svg>`;
}

function fetchBuffer(url: string): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          fetchBuffer(res.headers.location).then(resolve, reject);
          return;
        }
        const chunks: Buffer[] = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          if (res.statusCode !== 200) {
            reject(new Error(`${url} → HTTP ${res.statusCode}`));
            return;
          }
          resolve(Buffer.concat(chunks));
        });
      })
      .on("error", reject);
  });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  for (const [key, slug] of Object.entries(SIMPLE_ICONS)) {
    if (key === "shadcnui") continue;
    const body = await fetchBuffer(`${SI}/${slug}.svg`);
    fs.writeFileSync(path.join(OUT_DIR, `${key}.svg`), body);
    console.log("simple-icons", key);
  }

  const shadcn = await fetchBuffer(`${SI}/shadcnui.svg`);
  fs.writeFileSync(path.join(OUT_DIR, "shadcn-ui-light.svg"), shadcn);
  fs.writeFileSync(path.join(OUT_DIR, "shadcn-ui-dark.svg"), shadcn);

  for (const [key, url] of Object.entries(ICONIFY_URLS)) {
    fs.writeFileSync(path.join(OUT_DIR, `${key}.svg`), await fetchBuffer(url));
    console.log("iconify", key);
  }

  fs.writeFileSync(path.join(OUT_DIR, "foundry.svg"), letterIconSvg("Fo"));
  console.log("placeholder foundry");

  console.log(`Done. Icons in ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});