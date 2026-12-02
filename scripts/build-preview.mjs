// Builds preview/home.html from preview/template.html + every course in content/*.json
// Usage: npm run build:preview
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const template = readFileSync(join(root, "preview/template.html"), "utf8");

const marker = "/*__COURSES_JSON__*/";
if (!template.includes(marker)) {
  console.error("template is missing the " + marker + " placeholder");
  process.exit(1);
}

// every course file in content/ is inlined as an array — the mockup renders the whole library
const contentDir = join(root, "content");
const { readdirSync } = await import("node:fs");
const files = readdirSync(contentDir).filter(f => f.endsWith(".json"));
if (files.length === 0) {
  console.error("no course files found in content/");
  process.exit(1);
}
const courses = files.map(f => JSON.parse(readFileSync(join(contentDir, f), "utf8"))); // fail loudly on invalid JSON

const out = template.replace(marker, JSON.stringify(courses));
writeFileSync(join(root, "preview/home.html"), out);
// root index.html — the publishable entry point so the folder can be hosted as-is (here.now serves this at /)
writeFileSync(join(root, "index.html"), out);
console.log("preview built: preview/home.html + index.html (" + (out.length / 1024).toFixed(1) + " KB) from " + courses.length + " course(s): " + courses.map(c => c.id).join(", "));
