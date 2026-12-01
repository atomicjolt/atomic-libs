// Compares the Rollup build (dist/) with the Vite build (dist-vite/) while
// both exist. Run both builds first:
//
//   npm run build && npm run build:vite && node scripts/compare-builds.mjs
//
// Reports differences in: the files emitted, the names each entry exports
// (ESM and CommonJS), the bare imports left external, and the type
// declarations. Exits 1 if exports or external imports differ.

import { copyFileSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const builds = {
  rollup: { dir: join(root, "dist"), cjs: "cjs/index.js" },
  vite: { dir: join(root, "dist-vite"), cjs: "cjs/index.cjs" },
};
const require = createRequire(import.meta.url);
let failed = false;

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}
const files = (dir) => [...walk(dir)].map((f) => relative(dir, f)).sort();
const minus = (a, b) => a.filter((x) => !b.includes(x));

function report(title, a, b, { fatal = false } = {}) {
  const onlyRollup = minus(a, b);
  const onlyVite = minus(b, a);
  const same = !onlyRollup.length && !onlyVite.length;
  console.log(`\n${same ? "✓" : fatal ? "✗" : "~"} ${title}: rollup ${a.length}, vite ${b.length}`);
  for (const x of onlyRollup) console.log(`    only rollup: ${x}`);
  for (const x of onlyVite) console.log(`    only vite:   ${x}`);
  if (!same && fatal) failed = true;
}

// Loads a CommonJS file even when it has a .js extension in a "type": "module"
// package (which Node would otherwise load as ESM).
function requireCjs(file) {
  const copy = `${file}.compare.cjs`;
  copyFileSync(file, copy);
  try {
    return require(copy);
  } finally {
    rmSync(copy);
  }
}

// Bare specifiers a build imports values from (`from "x"`, `require("x")`):
// the dependencies it leaves external. Side-effect-only imports
// (`import "x";`) are collected separately: Rollup leaves them behind in
// modules whose code was tree-shaken away, Rolldown drops them.
function externals(dir) {
  const used = new Set();
  const sideEffectOnly = new Set();
  const usedPattern = /(?:\bfrom\s*|\brequire\()\s*["']([^"'./][^"']*)["']/g;
  // `import "x";` or a bare `require("x");` statement.
  const barePattern = /^\s*(?:import\s*|require\()["']([^"'./][^"']*)["']\)?;?\s*$/gm;
  for (const file of walk(dir)) {
    if (!/\.c?js$/.test(file)) continue;
    const code = readFileSync(file, "utf8");
    for (const [, spec] of code.matchAll(barePattern)) sideEffectOnly.add(spec);
    const withoutBare = code.replace(barePattern, "");
    for (const [, spec] of withoutBare.matchAll(usedPattern)) used.add(spec);
  }
  return {
    used: [...used].sort(),
    sideEffectOnly: [...sideEffectOnly].filter((spec) => !used.has(spec)).sort(),
  };
}

for (const { dir } of Object.values(builds)) {
  if (!statSync(dir, { throwIfNoEntry: false })) {
    console.error(`Missing ${relative(root, dir)}/: run both builds first.`);
    process.exit(1);
  }
}

// 1. Emitted files.
for (const sub of ["esm", "types"]) {
  report(
    `${sub} files`,
    files(join(builds.rollup.dir, sub)),
    files(join(builds.vite.dir, sub))
  );
}
report(
  "cjs files (index.js vs index.cjs)",
  files(join(builds.rollup.dir, "cjs")).map((f) => f.replace(/^index\.js/, "index.*")),
  files(join(builds.vite.dir, "cjs")).map((f) => f.replace(/^index\.cjs/, "index.*"))
);

// 2. Exported names.
const exportsOf = {};
for (const [name, { dir, cjs }] of Object.entries(builds)) {
  const esm = await import(pathToFileURL(join(dir, "esm/index.js")).href);
  exportsOf[name] = {
    esm: Object.keys(esm).sort(),
    cjs: Object.keys(requireCjs(join(dir, cjs))).filter((k) => k !== "__esModule").sort(),
  };
}
report("ESM exports", exportsOf.rollup.esm, exportsOf.vite.esm, { fatal: true });
report("CJS exports", exportsOf.rollup.cjs, exportsOf.vite.cjs, { fatal: true });

// 3. External imports.
for (const sub of ["esm", "cjs"]) {
  const a = externals(join(builds.rollup.dir, sub));
  const b = externals(join(builds.vite.dir, sub));
  report(`${sub} external imports`, a.used, b.used, { fatal: true });
  if (a.sideEffectOnly.length || b.sideEffectOnly.length) {
    report(`${sub} side-effect-only imports (informational)`, a.sideEffectOnly, b.sideEffectOnly);
  }
}

// 4. Type declarations present in both builds but with different contents.
const rollupTypes = files(join(builds.rollup.dir, "types"));
const viteTypes = new Set(files(join(builds.vite.dir, "types")));
const changed = rollupTypes.filter(
  (f) =>
    viteTypes.has(f) &&
    readFileSync(join(builds.rollup.dir, "types", f), "utf8") !==
      readFileSync(join(builds.vite.dir, "types", f), "utf8")
);
console.log(`\n${changed.length ? "~" : "✓"} type declarations with different contents: ${changed.length}`);
for (const f of changed) console.log(`    ${f}`);

console.log(failed ? "\nExports or external imports differ." : "\nExports and external imports match.");
process.exit(failed ? 1 : 0);
