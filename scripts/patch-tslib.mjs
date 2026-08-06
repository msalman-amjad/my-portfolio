/**
 * patch-tslib.mjs
 *
 * Post-build script: patches any .mjs file under .vercel/output that still
 * has `import { ... } from "tslib"` by replacing it with the actual helper
 * functions inlined from tslib/modules/index.js (CJS format).
 *
 * Run after `npm run build`.
 */
import { createRequire } from "module";
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, resolve } from "path";

const _require = createRequire(import.meta.url);

// Get the CJS tslib source and extract all exports
const tslibSrc = readFileSync(
  _require.resolve("tslib/modules/index.js"),
  "utf8",
);

// Convert CJS exports to ESM named exports so they can inline-replace the import
// tslib/modules/index.js exports everything as module.exports.X = ...
// We'll wrap it to expose named exports
const tslibInline = `
// ── tslib inlined by patch-tslib.mjs ──
var __tslibModule = {};
(function(module) {
${tslibSrc}
})({ exports: __tslibModule });
var { ${Object.keys(_require("tslib")).join(", ")} } = __tslibModule;
// ── end tslib ──
`;

function walkDir(dir) {
  const entries = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) entries.push(...walkDir(full));
    else if (name.endsWith(".mjs")) entries.push(full);
  }
  return entries;
}

const outputDir = resolve(".vercel/output/functions/__server.func");
let patched = 0;

for (const file of walkDir(outputDir)) {
  const content = readFileSync(file, "utf8");
  if (!content.includes('from "tslib"')) continue;

  // Extract named imports: import { a, b, c } from "tslib";
  const importMatch = content.match(/import\s*\{([^}]+)\}\s*from\s*["']tslib["'];?/);
  if (!importMatch) continue;

  const names = importMatch[1]
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  // Build inline replacement
  const tsLibFiltered = `
// ── tslib inlined by patch-tslib.mjs ──
var __tslibModule = {};
(function(module) {
${tslibSrc}
})({ exports: __tslibModule });
var { ${names.join(", ")} } = __tslibModule;
// ── end tslib ──
`;

  const patched_content = content.replace(importMatch[0], () => tsLibFiltered);
  writeFileSync(file, patched_content, "utf8");
  console.log(`✓ Patched: ${file}`);
  patched++;
}

console.log(`\nDone. Patched ${patched} file(s).`);
