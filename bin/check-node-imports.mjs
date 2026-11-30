// Loads every published workspace package's built entry in plain Node, the
// way an app's server, test runner or script would. Bundlers (Vite, webpack)
// are forgiving about module resolution; Node isn't, so packages that only
// work through a bundler fail here. See
// https://github.com/atomicjolt/atomic-libs/issues/327.
//
// Run after `npm run build --workspaces`.

import { readFile } from "node:fs/promises";

const readJson = async (path) =>
  JSON.parse(await readFile(new URL(path, import.meta.url), "utf8"));

const inGitHubActions = process.env.GITHUB_ACTIONS === "true";
const root = await readJson("../package.json");

let failures = 0;

for (const dir of root.workspaces) {
  const pkg = await readJson(`../${dir}/package.json`);
  if (pkg.private) continue;

  try {
    // Import by name, so resolution goes through the package's `main` /
    // `exports`, exactly as for an installed dependency.
    await import(pkg.name);
    console.log(`ok    ${pkg.name}`);
  } catch (error) {
    failures++;
    const reason = `${error.code ?? error.name}: ${String(error.message).split("\n")[0]}`;
    console.log(`FAIL  ${pkg.name}\n      ${reason}`);
    if (inGitHubActions) {
      console.log(`::error title=${pkg.name} can't be loaded in Node::${reason}`);
    }
  }
}

if (failures > 0) {
  console.error(
    `\n${failures} package(s) can't be loaded in Node. ` +
      "See https://github.com/atomicjolt/atomic-libs/issues/327."
  );
  process.exit(1);
}
