// Usage: node scripts/set-site-url.mjs https://your-domain.com
// Adds canonical + OG/Twitter absolute URLs to index.html and writes sitemap.xml and robots.txt.
import { readFileSync, writeFileSync } from "node:fs";
const raw = process.argv[2];
if (!raw) { console.error("Usage: node scripts/set-site-url.mjs https://your-domain.com"); process.exit(1); }
let u; try { u = new URL(raw); } catch { console.error("Invalid URL"); process.exit(1); }
if (u.protocol !== "https:") { console.error("Use an https URL"); process.exit(1); }
const base = u.origin + "/";
const html = readFileSync("index.html", "utf8");
const block = `<!--SEO-URL-START--><link rel="canonical" href="${base}"><meta property="og:url" content="${base}"><meta property="og:image" content="${base}og-image.png"><meta name="twitter:image" content="${base}og-image.png"><!--SEO-URL-END-->`;
const next = html.replace(/<!--SEO-URL-START-->[\s\S]*?<!--SEO-URL-END-->/, block);
if (next === html && !html.includes(block)) { console.error("SEO markers not found in index.html"); process.exit(1); }
writeFileSync("index.html", next);
const d = new Date().toISOString().slice(0, 10);
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${base}</loc><lastmod>${d}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`);
writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${base}sitemap.xml\n`);
console.log("Done:", base);
