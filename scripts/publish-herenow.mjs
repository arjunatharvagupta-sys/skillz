// Publish the Skillz site to here.now (https://here.now/docs)
//
// Usage:
//   node scripts/publish-herenow.mjs            # build dist/ and publish it (or update --slug)
//   node scripts/publish-herenow.mjs --dry-run  # build dist/ and print the manifest, don't publish
//   node scripts/publish-herenow.mjs --slug abc-def123
//   node scripts/publish-herenow.mjs --api-key hnk_...
//
// API key resolution (first match wins): --api-key flag, HERENOW_API_KEY env,
// ~/.herenow/credentials. Without a key the site is anonymous (expires in 24h
// and the script prints a claimUrl so it can be kept permanently).
//
// dist/ is rebuilt from scratch every run and contains ONLY the curated,
// publish-safe files: index.html, README.md, future_add.txt, docs/*.md,
// content/*.json. The publish step uploads everything in dist/, so the folder
// you drag into here.now is exactly the folder that gets published. Nothing
// private or irrelevant (.freebuff/, .git/, node_modules/, scripts/, preview
// sources, package files, .DS_Store) is ever copied or sent.
import { readFileSync, readdirSync, statSync, cpSync, rmSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { homedir } from "node:os";
import { dirname, join, extname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const API = "https://here.now/api/v1/publish";
const CLIENT = "freebuff/skillz-publish";

// ---- the exact publish folder (dist/) ------------------------------------
const SAFE_SOURCES = ["index.html", "README.md", "future_add.txt", "docs", "content"];
const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

function buildDist() {
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist, { recursive: true });
  for (const src of SAFE_SOURCES) {
    const abs = join(root, src);
    if (statSync(abs).isDirectory()) cpSync(abs, join(dist, src), { recursive: true });
    else cpSync(abs, join(dist, src));
  }
}

function collectDistFiles() {
  const files = [];
  const walk = dir => {
    for (const name of readdirSync(dir)) {
      if (name.startsWith(".")) continue; // .DS_Store etc.
      const abs = join(dir, name);
      const rel = relative(dist, abs);
      if (statSync(abs).isDirectory()) walk(abs);
      else {
        const buf = readFileSync(abs);
        files.push({
          path: rel,
          size: buf.length,
          contentType: CONTENT_TYPES[extname(rel).toLowerCase()] || "application/octet-stream",
          hash: createHash("sha256").update(buf).digest("hex"),
        });
      }
    }
  };
  walk(dist);
  if (!files.some(f => f.path === "index.html")) {
    console.error("dist/index.html missing — run `npm run build:preview` first.");
    process.exit(1);
  }
  return files.sort((a, b) => a.path.localeCompare(b.path));
}

function apiKeyFromArgs(argv) {
  const flag = argv.indexOf("--api-key");
  if (flag !== -1 && argv[flag + 1]) return argv[flag + 1];
  if (process.env.HERENOW_API_KEY) return process.env.HERENOW_API_KEY;
  try { return readFileSync(join(homedir(), ".herenow/credentials"), "utf8").trim(); } catch { return null; }
}

const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry-run");
const slugFlag = argv.indexOf("--slug");
const slug = slugFlag !== -1 ? argv[slugFlag + 1] : null;

// Rebuild first so index.html always matches the current content/.
await import("./build-preview.mjs");

buildDist();
const files = collectDistFiles();
const totalKB = (files.reduce((n, f) => n + f.size, 0) / 1024).toFixed(1);
console.log(`dist/ ready — ${files.length} file(s), ${totalKB} KB (this is exactly what gets published)`);
for (const f of files) console.log(`  ${f.path}  (${(f.size / 1024).toFixed(1)} KB, ${f.contentType})`);

if (dryRun) { console.log("\ndry-run — nothing published. Drag dist/ into here.now or run without --dry-run."); process.exit(0); }

const apiKey = apiKeyFromArgs(argv);
const headers = { "content-type": "application/json", "X-HereNow-Client": CLIENT };
if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;

const body = {
  files: files.map(({ path, size, contentType, hash }) => ({ path, size, contentType, hash })),
  displayName: "Skillz — the best resources on the internet, in the right order.",
  displayDescription: "Skillz organizes the best resources on the internet into structured, step-by-step learning paths. Learn anything, one best video at a time.",
};

const url = slug ? `${API}/${slug}` : API;
console.log(`\n${slug ? "updating" : "creating"} site…`);
const res = await fetch(url, { method: slug ? "PUT" : "POST", headers, body: JSON.stringify(body) });
const data = await res.json();
if (!res.ok) { console.error("publish failed:", JSON.stringify(data, null, 2)); process.exit(1); }

console.log(`site: ${data.siteUrl}`);

const { uploads = [], skipped = [] } = data.upload || {};
if (skipped.length) console.log(`skipped (unchanged): ${skipped.join(", ")}`);

const uploaded = await Promise.all(uploads.map(async u => {
  const buf = readFileSync(join(dist, u.path));
  const r = await fetch(u.url, { method: u.method, headers: u.headers, body: buf });
  if (!r.ok) throw new Error(`upload failed for ${u.path}: ${r.status}`);
  return u.path;
}));
if (uploaded.length) console.log(`uploaded: ${uploaded.join(", ")}`);

const fin = await fetch(data.upload.finalizeUrl, {
  method: "POST",
  headers: { "content-type": "application/json", ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}) },
  body: JSON.stringify({ versionId: data.upload.versionId }),
});
const finData = await fin.json();
if (!fin.ok) { console.error("finalize failed:", JSON.stringify(finData, null, 2)); process.exit(1); }

console.log(`\n✅ live: ${finData.siteUrl}`);
if (data.anonymous) {
  console.log("\n⚠️  anonymous site — it expires in 24 hours.");
  console.log(`   Save this claim link to keep it permanently: ${data.claimUrl}`);
}
