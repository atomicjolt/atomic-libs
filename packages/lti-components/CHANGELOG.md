# @atomicjolt/lti-components

## 1.3.0

### Minor Changes

- e1b467e: Declare the package as ESM so Node can load it. `dist` was always ESM syntax, but `package.json` had no `"type"`, so Node treated it as CommonJS and failed with "Cannot use import statement outside a module" (bundlers and Vitest hid this).

  - `"type": "module"`, compiled with `module`/`moduleResolution: "nodenext"`, and relative imports now carry `.js` extensions.
  - Added an `exports` map (`types` + `default`) for the main entry, plus `./package.json`.
  - Type declarations are now emitted next to the JavaScript in `dist/`, and `types` points at `dist/index.d.ts`. Previously `typings` pointed at a separate, hand-committed `types/` directory that could drift from `dist/`; that directory is removed.
  - Added a `files` list (`dist`, `src`) so the published tarball contains the build output.

  Why minor and not patch: the `exports` map blocks deep imports (for example `@atomicjolt/lti-components/dist/lti_launch_check`), and the old `types/` paths are gone. Import from `@atomicjolt/lti-components` instead. The package is ESM-only: `require()` works only on Node versions that support requiring ESM (20.19+/22.12+), and Jest needs ESM support or a transform for it.

### Patch Changes

- f23afd5: Publish only what the package needs: it no longer ships its test files.

  The build now clears its output directory first, so output left over from an earlier build can't be published.

- 8e5c595: Package metadata fixes from publint.

  - Declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.

## 1.2.1

### Patch Changes

- Upgrade to TS 6
- Updated dependencies
  - @atomicjolt/lti-client@2.7.1

## 1.2.0

### Patch Changes

- Updated dependencies
  - @atomicjolt/lti-client@2.7.0

## 1.1.3

### Patch Changes

- Update packages to support React 19
