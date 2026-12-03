# @atomicjolt/canvas-client

## 0.2.0

### Minor Changes

- 8e5c595: Package metadata fixes from publint.

  - **hooks, jsonforms, forms, canvas-client:** add an `exports` map (the entry point and its types, plus `./package.json`), so Node resolves the ESM build through `exports`. Paths other than the package root and `./package.json` can no longer be imported, which is why these are minor releases.
  - **atomic-elements:** also exports `./package.json`.
  - **All packages:** declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.
  - **atomic-fuel, lti-types, lti-client:** declare `"type": "commonjs"` explicitly.
  - **hooks:** add `"sideEffects": false`, so bundlers can tree-shake unused hooks.
  - **atomic-fuel:** use the `git+https` form of the repository URL.

### Patch Changes

- dde692b: Make the ESM builds loadable by Node's ESM loader (Vitest, SSR, Node scripts): relative imports in `dist` now include `.js` extensions. The packages are built with `module`/`moduleResolution: "nodenext"`, so an extensionless relative import now fails the build.

  Publish the source alongside `dist` so the source maps resolve (tests, stories and testing helpers excluded). `@atomicjolt/forms` now ships `lib` (its actual source) instead of the demo app in `src`.

  `@atomicjolt/atomic-elements`: the emitted declaration files now use `.js` extensions on relative imports, so TypeScript projects using `moduleResolution: "node16"`/`"nodenext"` see the package's exports.

## 0.1.3

### Patch Changes

- Upgrade to TS 6
- Updated dependencies
  - @atomicjolt/lti-client@2.7.1

## 0.1.1

### Patch Changes

- Fixed resize call when not providing your own onResize

## 0.1.0

### Patch Changes

- Updated dependencies
  - @atomicjolt/lti-client@2.7.0

## 0.0.1

### Patch Changes

- Correctly recorded dependencies for package
