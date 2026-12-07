import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(process.cwd(), "out");
const basePath = "/zaid-portfolio";
const html = [];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith(".html")) html.push(file);
  }
}
walk(root);

const missing = [];
for (const file of html) {
  const content = readFileSync(file, "utf8");
  const source = `/${relative(root, file).replaceAll("\\", "/")}`;
  for (const match of content.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1].replaceAll("&amp;", "&");
    if (!value.startsWith("/") || value.startsWith("//")) continue;
    const pathname = decodeURIComponent(new URL(value, "https://portfolio.test").pathname);
    const localPath = pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length) : pathname;
    const target = join(root, localPath.slice(1));
    if (!existsSync(target) && !existsSync(join(target, "index.html"))) {
      missing.push(`${source}: ${value}`);
    }
  }
  if (!content.includes('<main id="main"')) missing.push(`${source}: missing main landmark`);
}

if (missing.length) {
  console.error(missing.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Checked ${html.length} HTML pages: internal links, assets and main landmarks resolve.`);
}
