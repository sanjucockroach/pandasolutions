import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const baseUrl = process.env.QA_BASE_URL ?? "http://127.0.0.1:3100";
const executablePath =
  process.env.CHROME_EXECUTABLE ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const outputDir = path.join(process.cwd(), "outputs", "visual");
const routes = [
  ["home", "/"],
  ["schools", "/schools-edtech/"],
  ["ncert", "/ncert-deck/"],
  ["business", "/software-business/"],
  ["about", "/about/"],
  ["contact", "/contact/"],
  ["privacy", "/privacy/"],
];
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 1200 },
];

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true, executablePath });
const failures = [];

try {
  for (const [routeName, route] of routes) {
    for (const viewport of viewports) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(90_000);
      const consoleErrors = [];
      const failedRequests = [];

      page.on("console", (message) => {
        if (message.type() === "error") consoleErrors.push(message.text());
      });
      page.on("requestfailed", (request) => {
        if (request.method() !== "HEAD") {
          failedRequests.push(`${request.method()} ${request.url()}`);
        }
      });

      const response = await page.goto(`${baseUrl}${route}`, {
        waitUntil: "domcontentloaded",
        timeout: 90_000,
      });
      await page.waitForTimeout(400);
      if (!response?.ok()) failures.push(`${route} ${viewport.name}: HTTP ${response?.status()}`);

      const layout = await page.evaluate(() => ({
        h1: document.querySelectorAll("h1").length,
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));

      if (layout.h1 !== 1) failures.push(`${route} ${viewport.name}: expected one h1, found ${layout.h1}`);
      if (layout.scrollWidth > layout.clientWidth + 1) {
        failures.push(`${route} ${viewport.name}: horizontal overflow ${layout.scrollWidth}/${layout.clientWidth}`);
      }
      if (consoleErrors.length) failures.push(`${route} ${viewport.name}: console errors ${consoleErrors.join(" | ")}`);
      if (failedRequests.length) failures.push(`${route} ${viewport.name}: failed requests ${failedRequests.join(" | ")}`);

      await page.evaluate(async () => {
        const total = document.documentElement.scrollHeight;
        for (let y = 0; y < total; y += Math.max(window.innerHeight * 0.8, 500)) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 60));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(250);

      await page.screenshot({
        path: path.join(outputDir, `${routeName}-${viewport.name}.png`),
        fullPage: true,
      });

      if (viewport.name === "mobile") {
        const axe = await new AxeBuilder({ page }).analyze();
        const serious = axe.violations.filter((violation) =>
          ["serious", "critical"].includes(violation.impact ?? ""),
        );
        if (serious.length) {
          failures.push(
            `${route} accessibility: ${serious
              .map(
                (violation) =>
                  `${violation.id} (${violation.nodes
                    .slice(0, 4)
                    .map((node) => node.target.join(" "))
                    .join("; ")})`,
              )
              .join(", ")}`,
          );
        }

        await page.keyboard.press("Tab");
        const focusVisible = await page.evaluate(() => {
          const active = document.activeElement;
          if (!(active instanceof HTMLElement)) return false;
          const style = getComputedStyle(active);
          return style.outlineStyle !== "none" && parseFloat(style.outlineWidth) >= 2;
        });
        if (!focusVisible) failures.push(`${route} mobile: first keyboard focus is not visibly outlined`);
      }

      await context.close();
    }
  }

  const contactContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const contact = await contactContext.newPage();
  contact.setDefaultTimeout(90_000);
  const mutationRequests = [];
  contact.on("request", (request) => {
    if (!["GET", "HEAD", "OPTIONS"].includes(request.method())) {
      mutationRequests.push(`${request.method()} ${request.url()}`);
    }
  });
  await contact.goto(`${baseUrl}/contact/`, { waitUntil: "domcontentloaded", timeout: 90_000 });
  await contact.getByLabel("Your name optional").fill("QA visitor");
  await contact.getByLabel("Organisation optional").fill("PANDA QA");
  await contact.getByLabel("One-sentence requirement optional").fill("Review the contact composer.");
  if (mutationRequests.length) failures.push(`Contact composer made requests: ${mutationRequests.join(" | ")}`);
  await contactContext.close();
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Browser QA passed for ${routes.length} routes at ${viewports.length} viewports.`);
console.log(`Screenshots: ${outputDir}`);
