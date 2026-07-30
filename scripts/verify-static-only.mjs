import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const deniedDirectories = ["app/api", "pages/api", "server", "database", "prisma"];
const deniedPackages = [
  "@prisma/client",
  "prisma",
  "drizzle-orm",
  "mongoose",
  "mongodb",
  "pg",
  "mysql2",
  "sqlite3",
  "better-sqlite3",
  "firebase-admin",
  "@supabase/supabase-js",
];

async function exists(relativePath) {
  try {
    await readdir(path.join(root, relativePath));
    return true;
  } catch {
    return false;
  }
}

const foundDirectories = [];
for (const directory of deniedDirectories) {
  if (await exists(directory)) foundDirectories.push(directory);
}

const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const packages = { ...packageJson.dependencies, ...packageJson.devDependencies };
const foundPackages = deniedPackages.filter((name) => name in packages);

const sourceRoots = ["app", "components", "content", "lib"];
const sourceFiles = [];

async function collect(directory) {
  for (const entry of await readdir(path.join(root, directory), { withFileTypes: true })) {
    const relative = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(relative);
    if (entry.isFile() && /\.(ts|tsx|js|jsx)$/.test(entry.name)) sourceFiles.push(relative);
  }
}

for (const sourceRoot of sourceRoots) await collect(sourceRoot);

const violations = [];
for (const file of sourceFiles) {
  const contents = await readFile(path.join(root, file), "utf8");
  if (/["']use server["']/.test(contents)) violations.push(`${file}: server action`);
  if (/<form[^>]+method=["']post["']/i.test(contents)) violations.push(`${file}: form POST`);
  if (/ContactComposer\.tsx$/.test(file) && /\b(fetch|XMLHttpRequest|localStorage|sessionStorage|indexedDB)\b/.test(contents)) {
    violations.push(`${file}: contact composer storage or request`);
  }
}

if (foundDirectories.length || foundPackages.length || violations.length) {
  console.error({ foundDirectories, foundPackages, violations });
  process.exit(1);
}

console.log(`Static-only check passed across ${sourceFiles.length} source files.`);
