import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../out/", import.meta.url);
const expectedRoutes = [
  ["index.html", "/"],
  ["ollama-windows/index.html", "/ollama-windows/"],
  ["privacy/index.html", "/privacy/"],
];
const origin = "https://vanta.iigroup.workers.dev";
const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
const robots = await readFile(new URL("robots.txt", root), "utf8");
for (const [file, route] of expectedRoutes) {
  const html = await readFile(new URL(file, root), "utf8");
  assert.ok(html.includes('rel="canonical" href="' + origin + route + '"'), file + " canonical");
  assert.ok(sitemap.includes("<loc>" + origin + route + "</loc>"), route + " is in sitemap");
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, file + " heading");
}
assert.ok(robots.includes(origin + "/sitemap.xml"));
const home = await readFile(new URL("index.html", root), "utf8");
assert.ok(home.includes("https://github.com/IGamesI/vanta-site/releases/download/v2.3.1/VANTA-Setup.exe"));
assert.ok(home.includes("SoftwareApplication"));
console.log("Verified exported routes, canonicals, sitemap, robots, metadata, and installer URL.");
