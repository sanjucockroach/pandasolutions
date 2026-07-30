import type { MetadataRoute } from "next";
import { company } from "@/content/company";

export const dynamic = "force-static";

const routes = [
  "",
  "/schools-edtech",
  "/ncert-deck",
  "/software-business",
  "/about",
  "/contact",
  "/privacy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${company.siteUrl}${route}/`,
    lastModified: new Date("2026-07-30"),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.8,
  }));
}
