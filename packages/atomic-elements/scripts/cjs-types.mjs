// Gives the CommonJS build its own copy of the type declarations.
//
// The package is "type": "module", so TypeScript reads dist/types/*.d.ts as
// ESM. A `require()` of the package would then get ESM types for a CommonJS
// file ("masquerading as ESM"), which breaks under `moduleResolution: node16`
// / `nodenext`. Copying them to dist/cjs/types, next to a package.json that
// says "type": "commonjs", makes TypeScript read the copy as CommonJS.
// package.json `exports.require.types` points at the copy.

import { cpSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));

rmSync(`${dist}cjs/types`, { recursive: true, force: true });
cpSync(`${dist}types`, `${dist}cjs/types`, { recursive: true });
writeFileSync(`${dist}cjs/package.json`, `${JSON.stringify({ type: "commonjs" }, null, 2)}\n`);
