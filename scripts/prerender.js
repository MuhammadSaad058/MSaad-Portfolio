// Runs after `vite build`: renders every route to static HTML so that search engines
// and link previews get the full page without running JavaScript.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "node_modules/.prerender");

await build({
  root,
  logLevel: "warn",
  build: {
    ssr: "src/entry-server.tsx",
    outDir: ssrDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
});

const { renderApp, renderHead, renderRobots, renderSitemap, routes } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
const HEAD = /<!--seo:start-->[\s\S]*<!--seo:end-->/;
const APP = "<!--app-->";
if (!HEAD.test(template) || !template.includes(APP)) {
  throw new Error("index.html is missing the prerender markers");
}

const writePage = (url, file) => {
  const html = template
    .replace(HEAD, () => renderHead(url))
    .replace(APP, () => renderApp(url));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

for (const route of routes) writePage(route, path.join(dist, route, "index.html"));
// Vercel serves this file with a real 404 status for unknown URLs.
writePage("/404", path.join(dist, "404.html"));
fs.writeFileSync(path.join(dist, "sitemap.xml"), renderSitemap());
fs.writeFileSync(path.join(dist, "robots.txt"), renderRobots());

console.log(`Prerendered ${routes.length} pages, 404.html, sitemap.xml and robots.txt`);
