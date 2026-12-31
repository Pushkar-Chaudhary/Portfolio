/**
 * Writes every route out as finished HTML after `vite build`: its own title,
 * description, canonical link, social tags, structured data and content.
 * Also writes sitemap.xml, so a new project is listed without extra work.
 */
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const DIST = "dist";
const SSR = "node_modules/.prerender";
const SITE = "https://pushkarchaudhary.com.np";

await build({ logLevel: "warn", build: { ssr: "src/entry-server.jsx", outDir: SSR, emptyOutDir: true } });
const { render, routePaths, unlistedPaths } = await import(pathToFileURL(path.resolve(SSR, "entry-server.js")));

const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
const manifestFile = path.join(DIST, ".vite/manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));
const fonts = Object.values(manifest).map((entry) => entry.file).concat(fs.readdirSync(path.join(DIST, "assets")).map((file) => `assets/${file}`))
  .filter((file) => file.endsWith(".woff2"));

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function viewFor(route) {
  if (route === "/404") return "NotFound";
  if (route.startsWith("/projects/")) return "ProjectCase";
  if (route === "/") return "Home";
  return route.slice(1).replace(/^./, (letter) => letter.toUpperCase());
}

/** The view's own script and styles, so they load with the page and not after it. */
function viewAssets(route) {
  const seen = new Set();
  const links = new Set();
  const collect = (key) => {
    if (seen.has(key) || !manifest[key]) return;
    seen.add(key);
    const entry = manifest[key];
    if (!entry.isEntry) links.add(`<link rel="modulepreload" crossorigin href="/${entry.file}">`);
    if (!entry.isEntry) entry.css?.forEach((file) => links.add(`<link rel="stylesheet" crossorigin href="/${file}">`));
    entry.imports?.forEach(collect);
  };
  const key = `src/views/${viewFor(route)}.jsx`;
  if (!manifest[key]) throw new Error(`No built view for ${route}: expected ${key}`);
  collect(key);
  return [...links].filter((link) => !template.includes(link.match(/href="([^"]+)"/)[1]));
}

function headTags(head, route) {
  const { title, description, url, robots, type, image, schema } = head;
  const meta = (attribute, name, content) => `<meta ${attribute}="${name}" content="${escape(String(content))}" />`;
  return [
    `<title>${escape(title)}</title>`,
    ...(route === "/" || route === "/about" || route === "/404" ? [`<link rel="preload" as="image" href="/avatar-224.webp" imagesrcset="/avatar-224.webp 224w, /avatar-448.webp 448w" imagesizes="11rem">`] : []),
    meta("name", "description", description),
    meta("name", "robots", robots),
    ...(robots.startsWith("noindex") ? [] : [`<link rel="canonical" href="${url}" />`]),
    ...[...new Set(fonts)].map((file) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${file}">`),
    ...viewAssets(route),
    meta("property", "og:type", type),
    meta("property", "og:site_name", "Pushkar Chaudhary"),
    meta("property", "og:locale", "en_US"),
    meta("property", "og:url", url),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("property", "og:image", image.url),
    meta("property", "og:image:width", image.width),
    meta("property", "og:image:height", image.height),
    meta("property", "og:image:alt", image.alt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:site", "@pushkar_chau07"),
    meta("name", "twitter:creator", "@pushkar_chau07"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", description),
    meta("name", "twitter:image", image.url),
    meta("name", "twitter:image:alt", image.alt),
    ...(robots.startsWith("noindex") ? [] : [`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`]),
  ].join("\n    ");
}

const pictures = new Map();
for (const route of [...routePaths, "/404"]) {
  const { head, html } = await render(route);
  pictures.set(route, head.pictures);
  const page = template
    .replace("<!--head-->", () => headTags(head, route))
    .replace("<!--app-->", () => html);
  const file = path.join(DIST, route === "/404" ? "404.html" : `${route}/index.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
}

/** The day the site last changed, from git; today when history is missing. */
function lastChange() {
  try {
    return execSync("git log -1 --format=%cs", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || null;
  } catch {
    return null;
  }
}
const lastmod = lastChange() ?? new Date().toISOString().slice(0, 10);
const urls = routePaths.filter((route) => !unlistedPaths.includes(route)).map((route) => {
  const images = pictures.get(route).map((image) => `<image:image><image:loc>${escape(image)}</image:loc></image:image>`).join("");
  return `  <url><loc>${SITE}${route}</loc><lastmod>${lastmod}</lastmod>${images}</url>`;
});
fs.writeFileSync(path.join(DIST, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`);

fs.rmSync(path.dirname(manifestFile), { recursive: true });
fs.rmSync(SSR, { recursive: true });
console.log(`Prerendered ${routePaths.length} pages, 404.html and sitemap.xml`);
