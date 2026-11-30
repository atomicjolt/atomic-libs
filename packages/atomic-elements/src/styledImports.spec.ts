import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

// styled-components 6 has no `exports` map, so Node loads its CJS build.
// A default import (`import styled from "styled-components"`) then resolves to
// the module object and `styled.div` is undefined in consumers that load the
// package through Node (Jest, Vitest with deps externalized, SSR). The named
// import (`import { styled } from "styled-components"`) works everywhere.
//
// This guard scans the source of every package in the monorepo (plus the
// component scaffolding template) so the default import can't creep back in.

const repoRoot = path.resolve(__dirname, "../../..");
const roots = [
  path.join(repoRoot, "packages"),
  path.join(repoRoot, "templates"),
];

const SKIP_DIRS = new Set(["node_modules", "dist", "build"]);
const SOURCE_FILE = /\.(c|m)?(j|t)sx?$/;
const DEFAULT_IMPORT =
  /^\s*import\s+(?!type\b)[A-Za-z_$][\w$]*\s*(,\s*\{[^}]*\}\s*)?from\s*["']styled-components["']/m;

function collect(dir: string, out: string[] = []): string[] {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collect(full, out);
    else if (SOURCE_FILE.test(entry.name)) out.push(full);
  }
  return out;
}

describe("styled-components imports", () => {
  it("never uses the default import", () => {
    const offenders = roots
      .flatMap((root) => collect(root))
      .filter((file) => DEFAULT_IMPORT.test(fs.readFileSync(file, "utf8")))
      .map((file) => path.relative(repoRoot, file));

    expect(
      offenders,
      'Use `import { styled } from "styled-components"` instead of the default import'
    ).toEqual([]);
  });
});
