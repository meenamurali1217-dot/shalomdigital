import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SITE } from "./data/site.mjs";
import { buildGetStartedPage } from "./templates/getStartedPage.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

// 1. Re-minify styles.css so the /get-started styles are included without touching index.html
const cssSrc = fs.readFileSync(path.join(ROOT, "assets/css/styles.css"), "utf8");
fs.writeFileSync(path.join(ROOT, "assets/css/styles.min.css"), minifyCss(cssSrc), "utf8");

// 2. Write /get-started/index.html
const outDir = path.join(ROOT, "get-started");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "index.html"), buildGetStartedPage(), "utf8");

// 3. Add /get-started/ to sitemap.xml if not already present
const sitemapPath = path.join(ROOT, "sitemap.xml");
let sitemap = fs.readFileSync(sitemapPath, "utf8");
const targetLoc = `${SITE.domain}/get-started/`;
if (!sitemap.includes(targetLoc)) {
  const today = new Date().toISOString().slice(0, 10);
  const entry = `  <url>\n    <loc>${targetLoc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>0.9</priority>\n  </url>\n</urlset>`;
  sitemap = sitemap.replace("</urlset>", entry);
  fs.writeFileSync(sitemapPath, sitemap, "utf8");
}

console.log("Built /get-started/index.html, updated styles.min.css, and updated sitemap.xml without touching index.html.");
