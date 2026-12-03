import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { SITE } from "./data/site.mjs";
import { SERVICES } from "./data/services.mjs";
import { INDUSTRIES } from "./data/industries.mjs";
import { BLOG_POSTS } from "./data/blog.mjs";
import {
  buildHomePage,
  buildAboutPage,
  buildServicesOverviewPage,
  buildServiceDetailPage,
  buildIndustriesOverviewPage,
  buildIndustryDetailPage,
  buildPortfolioPage,
  buildBlogIndexPage,
  buildBlogArticlePage,
  buildContactPage,
  buildLegalPage,
  build404Page
} from "./templates/pages.mjs";
import { buildGetStartedPage } from "./templates/getStartedPage.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function prefixRootPaths(html) {
  if (!SITE.basePath) return html;
  const withBasePath = (url) =>
    url === SITE.basePath || url.startsWith(`${SITE.basePath}/`)
      ? url
      : `${SITE.basePath}${url}`;

  return html
    .replace(/(\bsrcset\s*=\s*)(["'])(.*?)\2/gi, (match, attr, quote, srcset) => {
      const updatedSrcset = srcset.replace(
        /(^|,\s*)(\/(?!\/))/g,
        (candidate, separator) => `${separator}${SITE.basePath}/`
      );
      return `${attr}${quote}${updatedSrcset}${quote}`;
    })
    .replace(/\b(href|src|data-endpoint)\s*=\s*(["'])(\/(?!\/)[^"']*)\2/gi, (match, attr, quote, url) =>
      `${attr}=${quote}${withBasePath(url)}${quote}`
    );
}

function writeOutput(relPath, content) {
  const fullPath = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const output = relPath.endsWith(".html") ? prefixRootPaths(content) : content;
  fs.writeFileSync(fullPath, output, "utf8");
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

function minifyJs(js) {
  return js
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("//"))
    .join("\n");
}

// 1. Minify CSS and JS assets
const cssSrc = fs.readFileSync(path.join(ROOT, "assets/css/styles.css"), "utf8");
writeOutput("assets/css/styles.min.css", minifyCss(cssSrc));

const jsSrc = fs.readFileSync(path.join(ROOT, "assets/js/main.js"), "utf8");
writeOutput("assets/js/main.min.js", minifyJs(jsSrc));

// 2. Build all HTML pages
const pages = [
  { file: "index.html", url: "/", priority: "1.0", html: buildHomePage() },
  { file: "about/index.html", url: "/about/", priority: "0.8", html: buildAboutPage() },
  { file: "services/index.html", url: "/services/", priority: "0.9", html: buildServicesOverviewPage() },
  { file: "industries/index.html", url: "/industries/", priority: "0.9", html: buildIndustriesOverviewPage() },
  { file: "portfolio/index.html", url: "/portfolio/", priority: "0.8", html: buildPortfolioPage() },
  { file: "blog/index.html", url: "/blog/", priority: "0.8", html: buildBlogIndexPage() },
  { file: "contact/index.html", url: "/contact/", priority: "0.9", html: buildContactPage() },
  { file: "get-started/index.html", url: "/get-started/", priority: "0.9", html: buildGetStartedPage() },
  {
    file: "privacy-policy/index.html",
    url: "/privacy-policy/",
    priority: "0.4",
    html: buildLegalPage({
      title: "Privacy Policy",
      path: "/privacy-policy/",
      description: "How Shalom Digital Solutions handles enquiry information submitted through this website.",
      sections: [
        {
          heading: "1. Information You Provide",
          body: "When you submit an enquiry through our contact form or initiate a WhatsApp conversation, we receive only the contact details and project description you voluntarily provide (such as your name, email address, phone number, company name, and service requirements)."
        },
        {
          heading: "2. How We Use Information",
          body: "Submitted details are used solely to respond to your enquiry, prepare project quotations, and communicate regarding requested digital services. We do not sell or rent visitor enquiry data to third parties."
        },
        {
          heading: "3. Third-Party Links & WhatsApp",
          body: "Clicking WhatsApp links opens the WhatsApp platform governed by WhatsApp's own terms and privacy policy. Standard web server logs may record basic diagnostic information such as browser type and request timestamps for security and uptime maintenance."
        },
        {
          heading: "4. Contact Regarding Privacy",
          body: `If you would like to update or request removal of enquiry details previously shared with us, please reach out via our Contact page or official WhatsApp channel (${SITE.whatsappDisplay}).`
        }
      ]
    })
  },
  {
    file: "terms-and-conditions/index.html",
    url: "/terms-and-conditions/",
    priority: "0.4",
    html: buildLegalPage({
      title: "Terms and Conditions",
      path: "/terms-and-conditions/",
      description: "Terms governing the use of the Shalom Digital Solutions corporate website and service enquiries.",
      sections: [
        {
          heading: "1. Website Purpose",
          body: "This website provides corporate information regarding services offered by Shalom Digital Solutions, including website development, mobile app development, custom software, SEO, and digital marketing."
        },
        {
          heading: "2. Project Scope & Quotations",
          body: "Any timelines, feature lists, or sample showcase concepts displayed on this website are informational. Specific project deliverables, pricing, payment milestones, and support terms are agreed separately in written project proposals."
        },
        {
          heading: "3. Intellectual Property",
          body: "Brand assets, visual materials, copy, and sample showcase graphics on this website belong to Shalom Digital Solutions unless otherwise stated."
        },
        {
          heading: "4. Limitation of Liability",
          body: "While we strive to keep all website content accurate and accessible, Shalom Digital Solutions is not liable for indirect damages arising from temporary unavailability or third-party external links."
        }
      ]
    })
  }
];

for (const svc of SERVICES) {
  pages.push({
    file: `services/${svc.slug}/index.html`,
    url: svc.url,
    priority: "0.9",
    html: buildServiceDetailPage(svc)
  });
}

for (const ind of INDUSTRIES) {
  pages.push({
    file: `industries/${ind.slug}/index.html`,
    url: ind.url,
    priority: "0.85",
    html: buildIndustryDetailPage(ind)
  });
}

BLOG_POSTS.forEach((post, idx) => {
  pages.push({
    file: `blog/${post.slug}/index.html`,
    url: post.url,
    priority: "0.75",
    html: buildBlogArticlePage(post, idx)
  });
});

for (const page of pages) {
  writeOutput(page.file, page.html);
}

// Build non-indexed custom 404 page
writeOutput("404.html", build404Page());

// Preserve /websites.html at root without /shalomdigital prefix corruption
writeOutput("websites.html", prefixRootPaths(fs.readFileSync(path.join(ROOT, "websites.html"), "utf8")));

// 3. Generate sitemap.xml (indexable canonical URLs only; excludes 404.html and noindex /websites.html)
const today = new Date().toISOString().slice(0, 10);
const sitemapEntries = pages.map((p) => ({
  loc: `${SITE.domain}${p.url}`,
  priority: p.priority
}));

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${today}</lastmod>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
writeOutput("sitemap.xml", sitemapXml);

// 4. Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /
Disallow: /api/
Disallow: /src/

Sitemap: ${SITE.domain}/sitemap.xml
`;
writeOutput("robots.txt", robotsTxt);

console.log(`Built ${pages.length} HTML pages, minified CSS/JS, sitemap.xml, and robots.txt.`);
