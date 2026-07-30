import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const routes = [
  "index.html",
  "schools-edtech/index.html",
  "ncert-deck/index.html",
  "software-business/index.html",
  "about/index.html",
  "contact/index.html",
  "privacy/index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
];

test("exports every required public route", async () => {
  for (const route of routes) await access(path.join(process.cwd(), "out", route));
});

test("renders meaningful static HTML without the starter marker", async () => {
  const html = await readFile(path.join(process.cwd(), "out", "index.html"), "utf8");
  assert.match(html, /Build what/);
  assert.match(html, /comes next\./);
  assert.match(html, /PANDA Solutions/);
  assert.doesNotMatch(html, /codex-preview/);
  assert.doesNotMatch(html, /Your site is taking shape/);
});
