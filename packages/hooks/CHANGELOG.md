# @atomicjolt/hooks

## 0.4.0

### Minor Changes

- 8e5c595: Package metadata fixes from publint.

  - Add an `exports` map (the entry point and its types, plus `./package.json`), so Node resolves the ESM build through `exports`. Paths other than the package root and `./package.json` can no longer be imported, which is why this is a minor release.
  - Declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.
  - Add `"sideEffects": false`, so bundlers can tree-shake unused hooks.

### Patch Changes

- dde692b: Make the ESM build loadable by Node's ESM loader (Vitest, SSR, Node scripts): relative imports in `dist` now include `.js` extensions. The package is built with `module`/`moduleResolution: "nodenext"`, so an extensionless relative import now fails the build.

  Publish the source alongside `dist` so the source maps resolve (tests, stories and testing helpers excluded).

## 0.3.4

### Patch Changes

- Upgrade to TS 6

## 0.3.3

### Patch Changes

- Update packages to support React 19
