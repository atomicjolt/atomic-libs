# Consumer tests

A small test app that installs the `@atomicjolt/*` packages **from `npm pack` tarballs** and uses
them the way an app does: through their published entry points (`main` / `module` / `exports`),
under both **Vitest** (ESM) and **Jest** (CommonJS). Vitest uses its default handling of
dependencies. Jest is configured the way we tell Jest apps to configure it (see below).

Each package's own tests run against its *source* through Vite, so they pass even when the
published package can't be used by an app. These tests catch that: missing file extensions in ESM
output, CommonJS/ESM interop bugs, missing `files`,
wrong `main` / `exports`, and dependencies that only resolve inside the monorepo.

The tests are deliberately small (one file per package): import the package and do one real
thing with it. Behavior belongs in each package's own tests.

## Running

Build first: the tarballs contain `dist`, not source.

```sh
npm run build --workspaces

npm run test:consumers                # clean install in a temp directory (what CI runs)
npm run test:consumers -- --reuse     # keep the app between runs; later runs only
                                      # reinstall the @atomicjolt tarballs (much faster)
```

After changing a package, rebuild it (`npm run build --workspace @atomicjolt/<name>`) and run
again; `--reuse` repacks every package and reinstalls just the tarballs.

## How it works

`scripts/run-tarball.mjs`:

1. Runs `npm pack` on every publishable workspace package.
2. Copies this directory (tests and config) into an app directory **outside the repo**, and points
   its `@atomicjolt/*` dependencies at the tarballs. `overrides` makes packages that depend on
   each other (e.g. lti-server → lti-client) use the tarballs too.
3. Runs `npm install` there, like an app would.
4. Runs Vitest and Jest, reporting both, and exits non-zero if either fails. Jest can crash and
   still exit 0, so the script also checks Jest's JSON results and fails unless every suite was
   reported.

The app is never inside the repo: there, Node would fall back to the monorepo's `node_modules`
(and its workspace links) for anything the app is missing, hiding the problems these tests look
for. This directory is not an npm workspace for the same reason.

## Environment notes

- Tests run in jsdom (`window`, `document`), like an app's component tests. `lti-server` is
  server-side, so its test runs in the Node environment (see the docblock in its test file).
- Jest's jsdom environment lacks `TextEncoder` / `TextDecoder`, and jsdom lacks
  `ResizeObserver`; the setup files add them, as apps' test setups do.

## Jest setup for apps

Most of the packages are built with plain `tsc` and ship only ESM, which Jest's CommonJS runtime
can't `require`. Apps using Jest have Babel compile them (and `jose`, which `lti-server` uses and
which also ships only ESM), as `jest.config.cjs` here does:

```js
transform: { "^.+\\.[jt]sx?$": "babel-jest" },
transformIgnorePatterns: ["/node_modules/(?!(@atomicjolt|jose)/)"],
```

Babel must be configured with a project-wide `babel.config.js` (not `.babelrc`), or it won't apply
inside `node_modules`.
