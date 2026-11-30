# Consumer tests

Smoke tests that use the published `@atomicjolt/*` packages **the way an app does**: through
their built entry points (`main` / `module` / `exports`), under both **Vitest** (ESM) and **Jest**
(CommonJS), with each runner's default handling of dependencies (no inlining, transforming or
aliasing of `@atomicjolt/*`).

Each package's own tests run against its *source* through Vite, so they pass even when the
published build can't be loaded by an app. These tests catch that: missing file extensions in ESM
output, ESM-only packages that Jest can't `require`, CommonJS/ESM interop bugs, missing `files`,
wrong `main` / `exports`, and dependencies that only resolve inside the monorepo.

The tests are deliberately small (one file per package): import the package and do one real
thing with it. Behavior belongs in each package's own tests.

## Running

Build first: these test `dist`, not source.

```sh
npm run build --workspaces

# Against the workspace builds (quick)
npm run test:consumers
npm run test:vitest --workspace @atomicjolt/consumer-tests   # one runner
npm run test:jest --workspace @atomicjolt/consumer-tests

# Against `npm pack` tarballs installed into a temporary app outside the repo
npm run test:consumers:tarball            # add -- --keep to keep the temp app
```

## How each mode works

- **Local:** the workspace links each package to its build output. Linked packages aren't inside
  `node_modules`, so both runners would compile them like source by default; the configs mark
  them external (`server.deps.external` in Vitest, `transformIgnorePatterns` in Jest) to match
  how an installed package is loaded.
- **Tarball** (`scripts/run-tarball.mjs`): `npm pack` every publishable workspace, copy this
  harness to a temp directory, point its `@atomicjolt/*` dependencies at the tarballs (plus
  `overrides` for packages that depend on each other), `npm install`, and run both runners. This
  is the closest thing to installing from npm, so it also checks packaging.

## Environment notes

- Tests run in jsdom (`window`, `document`), like an app's component tests. `lti-server` is
  server-side, so its test runs in the Node environment (see the docblock in its test file).
- Jest's jsdom environment lacks `TextEncoder` / `TextDecoder`, and jsdom lacks
  `ResizeObserver`; the setup files add them, as apps' test setups do.
