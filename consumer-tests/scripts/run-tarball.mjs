// Runs the consumer tests against the packages as npm would publish them:
// `npm pack` each publishable workspace, install the tarballs into a copy of
// this test app outside the workspace (so nothing resolves through the
// monorepo), and run Vitest and Jest there. Besides runtime loading, this
// catches missing `files` entries, wrong `main` / `exports`, and dependency
// declarations that only work inside the monorepo.
//
// Run after `npm run build --workspaces`:
//   npm run test:consumers                 clean install in a temp directory (CI)
//   npm run test:consumers -- --reuse      keep the app in <tmpdir>/atomic-libs-consumers
//                                          and only reinstall the @atomicjolt tarballs
//                                          on later runs (fast local iteration)
//
// The app always lives outside the repo: inside it, Node would fall back to
// the monorepo's node_modules (and its workspace links) for anything the app
// is missing, hiding exactly the problems these tests look for.

import { execFileSync, spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const harnessDir = resolve(fileURLToPath(new URL("..", import.meta.url)));
const repoDir = resolve(harnessDir, "..");
const reuse = process.argv.includes("--reuse");

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: "inherit" });

const workDir = reuse
  ? join(tmpdir(), "atomic-libs-consumers")
  : mkdtempSync(join(tmpdir(), "atomic-libs-consumers-"));
const tarballDir = join(workDir, "tarballs");
const appDir = join(workDir, "app");
const reusing = reuse && existsSync(join(appDir, "node_modules"));
console.log(`${reusing ? "Reusing" : "Creating"} test app in ${appDir}`);

// 1. Pack every publishable workspace package (fresh tarballs every run).
rmSync(tarballDir, { recursive: true, force: true });
mkdirSync(tarballDir, { recursive: true });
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

// 2. Copy the test app (tests and config; never node_modules) and
//    point its @atomicjolt dependencies at the tarballs. `overrides` makes
//    @atomicjolt packages that depend on each other use the tarballs too.
//    Only regular dependencies: npm can't resolve overrides of peer
//    dependencies, and peers are already met by the app's own installs.
cpSync(harnessDir, appDir, {
  recursive: true,
  filter: (src) => {
    const rel = src.slice(harnessDir.length);
    return !/^\/node_modules(\/|$)/.test(rel);
  },
});
const appPkg = readJson(join(appDir, "package.json"));
for (const name of Object.keys(appPkg.dependencies)) {
  if (tarballs[name]) appPkg.dependencies[name] = tarballs[name];
}
appPkg.overrides = Object.fromEntries(
  [...internalDependencies].map((name) => [name, tarballs[name]])
);
writeFileSync(join(appDir, "package.json"), JSON.stringify(appPkg, null, 2));

// 3. Install like an app would. When reusing, drop the old @atomicjolt
//    installs and the lockfile (which pins the old tarballs' integrity) so
//    npm installs the new tarballs; everything else is already installed.
if (reusing) {
  rmSync(join(appDir, "node_modules", "@atomicjolt"), { recursive: true, force: true });
  rmSync(join(appDir, "package-lock.json"), { force: true });
}
run("npm", ["install", "--no-audit", "--no-fund", "--loglevel", "error"], appDir);

// 4. Run both runners; report both even if the first fails.
const results = {};
// Jest can crash mid-run (e.g. in a reporter) and still exit 0, so it also
// writes JSON results, and the run only counts if every suite was reported.
const jestResults = join(appDir, "jest-results.json");
rmSync(jestResults, { force: true });
const runnerArgs = {
  vitest: [],
  jest: ["--", "--json", `--outputFile=${jestResults}`],
};
for (const runner of ["vitest", "jest"]) {
  console.log(`\n=== ${runner} ===`);
  results[runner] = spawnSync("npm", ["run", `test:${runner}`, ...runnerArgs[runner]], {
    cwd: appDir,
    stdio: "inherit",
  }).status;
}
if (results.jest === 0) {
  const summary = existsSync(jestResults) ? JSON.parse(readFileSync(jestResults, "utf8")) : null;
  const reported = summary ? summary.numPassedTestSuites + summary.numFailedTestSuites : 0;
  if (!summary || !summary.success || reported !== summary.numTotalTestSuites) {
    console.error(
      `\njest exited 0 but reported ${reported} of ${summary?.numTotalTestSuites ?? "?"} suites; treating it as failed.`
    );
    results.jest = 1;
  }
}

console.log(
  "\nConsumer test results:",
  Object.entries(results)
    .map(([runner, status]) => `${runner} ${status === 0 ? "passed" : "failed"}`)
    .join(", ")
);
if (!reuse) rmSync(workDir, { recursive: true, force: true });

process.exit(Object.values(results).some((status) => status !== 0) ? 1 : 0);
