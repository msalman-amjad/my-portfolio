/**
 * patch-tslib.mjs
 *
 * Post-build script: patches any .mjs file under .vercel/output that has
 * `import { ... } from "tslib"` by inlining tslib.js (UMD/CJS source) directly.
 *
 * Run after `npm run build`.
 */
import { createRequire } from "module";
import { readFileSync, writeFileSync, readdirSync, statSync } from "fs";
import { join, resolve } from "path";

const _require = createRequire(import.meta.url);

// Read tslib.js — the UMD/IIFE build that declares all helpers as `var __awaiter`, etc.
// This is safe to embed verbatim inside an ESM module body because it only declares vars.
const tslibSrc = readFileSync(_require.resolve("tslib/tslib.js"), "utf8");

// Wrap in a block comment to clearly mark the inlined section
const TSLIB_INLINE_HEADER = "// ── tslib@2 inlined by patch-tslib.mjs ──";
const TSLIB_INLINE_FOOTER = "// ── end tslib ──";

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

  // Match: import { __awaiter, ... } from "tslib";
  const importRegex = /import\s*\{[^}]+\}\s*from\s*["']tslib["'];?/;
  if (!importRegex.test(content)) continue;

  // Replace the import statement with the inline UMD source.
  // Use a function replacer to prevent $ in tslibSrc from being interpreted as
  // special replacement patterns (e.g. $& would insert the matched text).
  const inlined = `${TSLIB_INLINE_HEADER}\n${tslibSrc}\n${TSLIB_INLINE_FOOTER}`;
  const patched_content = content.replace(importRegex, () => inlined);

  writeFileSync(file, patched_content, "utf8");
  console.log(`✓ Patched: ${file}`);
  patched++;
}

console.log(`\nDone. Patched ${patched} file(s).`);
