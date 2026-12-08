# @atomicjolt/canvas-client

## 0.2.0

### Minor Changes

- 8e5c595: Package metadata fixes from publint.

  - Add an `exports` map (the entry point and its types, plus `./package.json`), so Node resolves the ESM build through `exports`. Paths other than the package root and `./package.json` can no longer be imported, which is why this is a minor release.
  - Declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.

### Patch Changes

- dde692b: Make the ESM build loadable by Node's ESM loader (Vitest, SSR, Node scripts): relative imports in `dist` now include `.js` extensions. The package is built with `module`/`moduleResolution: "nodenext"`, so an extensionless relative import now fails the build.

  Publish the source alongside `dist` so the source maps resolve (tests, stories and testing helpers excluded).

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
