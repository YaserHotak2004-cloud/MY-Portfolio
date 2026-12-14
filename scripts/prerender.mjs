/**
 * Post-build SEO step.
 *
 * React apps normally ship a single index.html, so every route is handled by
 * client-side JavaScript. That is why direct visits to /about or /projects
 * return "not found" on static hosts. This script writes a real HTML file for
 * every route with its own title, description, canonical, Open Graph tags and
 * JSON-LD, and generates robots.txt + sitemap.xml.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";

const root = path.resolve(fileURLToPath(new URL("..", import.meta.url)));

// A postbuild process does not inherit variables from Vite's .env loading, so
// read them here before importing the site config. Host env vars still win.
const env = loadEnv("production", root, "VITE_");
if (!process.env.VITE_SITE_URL && env.VITE_SITE_URL) {
  process.env.VITE_SITE_URL = env.VITE_SITE_URL;
}

const {
  OG_IMAGE,
  OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
  pages,
  sitemapPages,
} = await import("../src/seo/site.js");

const dist = path.join(root, "dist");
const templatePath = path.join(dist, "index.html");

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const absoluteUrl = (routePath) =>
  routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;

function renderHead(data) {
  const url = absoluteUrl(data.path);
  const robots = data.noindex
    ? "noindex, follow"
    : "index, follow, max-image-preview:large";
  const jsonLd =
    !data.noindex && data.jsonLd
      ? `\n    <script type="application/ld+json" id="seo-jsonld">${JSON.stringify(
          data.jsonLd(),
        )}</script>`
      : "";

  return `
    <title>${escapeHtml(data.title)}</title>
    <meta name="description" content="${escapeHtml(data.description)}" />
    <meta name="author" content="Yaser Mortaza" />
    <meta name="robots" content="${robots}" />
    ${data.noindex ? "" : `<link rel="canonical" href="${url}" />`}

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
    <meta property="og:title" content="${escapeHtml(data.title)}" />
    <meta property="og:description" content="${escapeHtml(data.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />
    <meta property="og:locale" content="en_US" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(data.title)}" />
    <meta name="twitter:description" content="${escapeHtml(data.description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <meta name="twitter:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />${jsonLd}
`;
}

function stripSeoTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/gi, "")
    .replace(
      /<meta\s+(?:name|property)="(?:description|author|robots|og:[^"]+|twitter:[^"]+)"[^>]*>\s*/gi,
      "",
    )
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "")
    .replace(
      /<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi,
      "",
    );
}

function buildPage(template, data) {
  return stripSeoTags(template).replace(
    "</head>",
    `${renderHead(data).trim()}\n  </head>`,
  );
}

function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = sitemapPages
    .map(
      (page) => `  <url>
    <loc>${absoluteUrl(page.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changeFrequency}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

async function main() {
  let template;

  try {
    template = await fs.readFile(templatePath, "utf8");
  } catch {
    throw new Error(
      "dist/index.html was not found. Run `npm run build` before `node scripts/prerender.mjs`.",
    );
  }

  for (const data of Object.values(pages)) {
    if (data.noindex) continue;

    const html = buildPage(template, data);

    if (data.path === "/") {
      await fs.writeFile(path.join(dist, "index.html"), html);
      continue;
    }

    const routeDir = path.join(dist, data.path.replace(/^\/+/, ""));
    await fs.mkdir(routeDir, { recursive: true });
    await fs.writeFile(path.join(routeDir, "index.html"), html);
  }

  // Static hosts serve this for unknown URLs; the app renders the 404 page.
  await fs.writeFile(
    path.join(dist, "404.html"),
    buildPage(template, pages.notFound),
  );

  await fs.writeFile(path.join(dist, "sitemap.xml"), sitemap());

  await fs.writeFile(
    path.join(dist, "robots.txt"),
    `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
  );

  console.log(
    `SEO prerender complete: ${sitemapPages.length} routes, sitemap.xml, robots.txt, 404.html`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
