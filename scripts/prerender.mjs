import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const distDir = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
const base = (process.env.VITE_BASE || "/").replace(/\/+$/, "") + "/";
const siteOrigin = (process.env.SITE_ORIGIN || "https://www.allaucreative.fr").replace(/\/+$/, "");

const entryUrl = pathToFileURL(path.join(ssrDir, "entry-server.js")).href;
const { render, ROUTES } = await import(entryUrl);

const escapeAttr = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const faviconHref = `${base}media/1ee9cf_a8aa9dab701344af807d52c8f8df2ec1~mv2.png`;

for (const route of ROUTES) {
  const appHtml = render(route.path);
  const canonicalUrl =
    route.path === "/"
      ? `${siteOrigin}${base}`
      : `${siteOrigin}${base}${route.path.replace(/^\//, "")}/`;

  const html = template
    .replace(/<!--app-title-->/g, escapeAttr(route.title))
    .replace(/<!--app-description-->/g, escapeAttr(route.description))
    .replace(
      "<!--app-canonical-->",
      `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`
    )
    .replace("<!--app-favicon-->", escapeAttr(faviconHref))
    .replace("<!--app-html-->", appHtml);

  const outFile =
    route.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.path.replace(/^\//, ""), "index.html");

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, "utf8");
  console.log(`Pre-rendered ${route.path} -> ${path.relative(distDir, outFile)}`);
}

// 404 fallback page (useful on GitHub Pages)
fs.copyFileSync(path.join(distDir, "index.html"), path.join(distDir, "404.html"));

// Disable Jekyll processing on GitHub Pages
fs.writeFileSync(path.join(distDir, ".nojekyll"), "", "utf8");

// robots.txt & sitemap.xml
fs.writeFileSync(
  path.join(distDir, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}${base}sitemap.xml\n`,
  "utf8"
);

const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map((r) => {
  const loc =
    r.path === "/"
      ? `${siteOrigin}${base}`
      : `${siteOrigin}${base}${r.path.replace(/^\//, "")}/`;
  const priority = r.path === "/" ? "1.0" : r.path === "/moulage-3d" ? "0.9" : "0.7";
  return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
}).join("\n");

fs.writeFileSync(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  "utf8"
);

// Clean up temporary SSR bundle
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`\nDone! ${ROUTES.length} static pages generated in dist/ (0 Wix dependencies).`);
