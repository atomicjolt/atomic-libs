// Runs the consumer tests against the packages as npm would publish them:
// `npm pack` each publishable workspace, install the tarballs into a copy of
// this harness outside the repo (so nothing resolves through the workspace's
// node_modules), and run Vitest and Jest there. This catches what the local
// run can't: missing `files` entries, wrong `main` / `exports`, and
// dependency declarations that only work inside the monorepo.
//
// Run after `npm run build --workspaces`. Usage:
//   node consumer-tests/scripts/run-tarball.mjs [--keep]

import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const harnessDir = resolve(fileURLToPath(new URL("..", import.meta.url)));
const repoDir = resolve(harnessDir, "..");
const keep = process.argv.includes("--keep");

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: "inherit" });

const workDir = mkdtempSync(join(tmpdir(), "atomic-libs-consumers-"));
const tarballDir = join(workDir, "tarballs");
const appDir = join(workDir, "app");
mkdirSync(tarballDir);
console.log(`Working in ${workDir}`);

// 1. Pack every publishable workspace package.
const tarballs = {};
// @atomicjolt packages that other @atomicjolt packages list as regular
// dependencies (peers are satisfied by the app installing every tarball).
const internalDependencies = new Set();
for (const dir of readJson(join(repoDir, "package.json")).workspaces) {
  const pkgDir = join(repoDir, dir);
  const pkg = readJson(join(pkgDir, "package.json"));
  if (pkg.private) continue;
  for (const dep of Object.keys(pkg.dependencies ?? {})) {
    if (dep.startsWith("@atomicjolt/")) internalDependencies.add(dep);
  }
  const output = execFileSync(
    "npm",
    ["pack", "--json", "--pack-destination", tarballDir],
    { cwd: pkgDir, encoding: "utf8" }
  );
  const [{ filename }] = JSON.parse(output);
  tarballs[pkg.name] = `file:${join(tarballDir, filename)}`;
  console.log(`packed ${pkg.name} -> ${filename}`);
}

// 2. Copy the harness (without node_modules) and point it at the tarballs.
//    `overrides` makes @atomicjolt packages that depend on each other use the
//    tarballs too. Only regular dependencies: npm can't resolve overrides of
//    peer dependencies, and peers are already met by the app's own installs.
cpSync(harnessDir, appDir, {
  recursive: true,
  filter: (src) => !src.includes(`${harnessDir}/node_modules`) && !src.endsWith("/node_modules"),
});
const appPkg = readJson(join(appDir, "package.json"));
for (const name of Object.keys(appPkg.dependencies)) {
  if (tarballs[name]) appPkg.dependencies[name] = tarballs[name];
}
appPkg.overrides = {
  ...appPkg.overrides,
  ...Object.fromEntries([...internalDependencies].map((name) => [name, tarballs[name]])),
};
delete appPkg.scripts["test:tarball"];
writeFileSync(join(appDir, "package.json"), JSON.stringify(appPkg, null, 2));

// 3. Install like an app would.
run("npm", ["install", "--no-audit", "--no-fund", "--loglevel", "error"], appDir);

// 4. Run both runners; report both even if the first fails.
const results = {};
for (const runner of ["vitest", "jest"]) {
  console.log(`\n=== ${runner} (tarballs) ===`);
  results[runner] = spawnSync("npm", ["run", `test:${runner}`], { cwd: appDir, stdio: "inherit" }).status;
}

console.log("\nTarball results:", Object.entries(results).map(([r, s]) => `${r} ${s === 0 ? "passed" : "failed"}`).join(", "));
if (keep) console.log(`Kept ${workDir}`);
else rmSync(workDir, { recursive: true, force: true });

process.exit(Object.values(results).some((status) => status !== 0) ? 1 : 0);
