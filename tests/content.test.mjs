import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { company } from "../content/company.ts";
import { businessServices, schoolServices } from "../content/services.ts";

test("keeps approved service counts and contact configuration", () => {
  assert.equal(schoolServices.length, 5);
  assert.equal(businessServices.length, 5);
  assert.equal(company.phoneDisplay, "+91 70268 11812");
  assert.equal(company.whatsappNumber, "917026811812");
  assert.equal(company.brochures.schools, null);
  assert.equal(company.brochures.business, null);
});

test("keeps each service complete and visually distinct", async () => {
  const services = [...schoolServices, ...businessServices];
  assert.equal(new Set(services.map((service) => service.image.alt)).size, services.length);
  for (const service of services) {
    assert.equal(service.capabilities.length, 3);
    assert.ok(service.whatsappTopic);
    assert.ok(service.image.alt);
    await access(path.join(process.cwd(), "public", service.image.src));
  }
});

test("contains no banned marketing claims in public content", async () => {
  const sources = [
    "content/services.ts",
    "app/page.tsx",
    "app/schools-edtech/page.tsx",
    "app/software-business/page.tsx",
    "app/ncert-deck/page.tsx",
  ];
  const content = (
    await Promise.all(sources.map((file) => readFile(path.join(process.cwd(), file), "utf8")))
  ).join("\n").toLowerCase();
  for (const phrase of [
    "lorem ipsum",
    "industry-leading",
    "number one",
    "guaranteed results",
    "100% automation",
    "official ncert partner",
    "trusted by thousands",
    "award-winning",
  ]) {
    assert.equal(content.includes(phrase), false, `Found banned phrase: ${phrase}`);
  }
});
