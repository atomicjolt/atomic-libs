// Adds explicit `.js` extensions to the relative imports in the emitted
// declaration files (dist/types). The package is `"type": "module"`, so
// TypeScript consumers using `moduleResolution: "node16"` / `"nodenext"` treat
// these files as ESM and can't resolve extensionless relative imports: every
// `export * from "./components"` would silently export nothing.
// The TypeScript compiler (run by vite-plugin-dts) never adds extensions; the
// JS output already has them (Vite).

import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The declarations directory: dist/types unless another is given.
const typesDir = process.argv[2]
  ? resolve(process.argv[2])
  : fileURLToPath(new URL("../dist/types", import.meta.url));

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile();

function* declarationFiles(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* declarationFiles(path);
    else if (entry.name.endsWith(".d.ts")) yield path;
  }
}

const specifier = /(\b(?:from|import)\s*\(?\s*)(["'])(\.{1,2}(?:\/[^"']*)?)\2/g;
const unresolved = [];

for (const file of declarationFiles(typesDir)) {
  const source = readFileSync(file, "utf8");
  const output = source.replace(specifier, (match, prefix, quote, spec) => {
    if (/\.(c|m)?js$/.test(spec)) return match;
    const base = resolve(dirname(file), spec);
    if (isFile(`${base}.d.ts`)) return `${prefix}${quote}${spec}.js${quote}`;
    if (isFile(join(base, "index.d.ts"))) {
      return `${prefix}${quote}${spec.replace(/\/$/, "")}/index.js${quote}`;
    }
    unresolved.push(`${file}: ${spec}`);
    return match;
  });
  if (output !== source) writeFileSync(file, output);
}

if (unresolved.length) {
  console.error("Could not resolve relative imports in declarations:");
  for (const entry of unresolved) console.error(`  ${entry}`);
  process.exit(1);
}
