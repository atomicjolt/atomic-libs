# @atomicjolt/lti-server

## 3.4.0

### Minor Changes

- e1b467e: Declare the package as ESM so Node can load it. `dist` was always ESM syntax, but `package.json` had no `"type"`, so Node treated it as CommonJS and failed with "Cannot use import statement outside a module" (bundlers and Vitest hid this).

  - `"type": "module"`, compiled with `module`/`moduleResolution: "nodenext"`, and relative imports now carry `.js` extensions so Node's ESM resolver can follow them.
  - Added an `exports` map (`types` + `default`) for the main entry, plus `./package.json`.
  - Removed `sourceRoot: "/"` from the build. It made source maps resolve sources as `//libs/oidc.ts`, which Jest parses as a file URL with host `libs` and crashes on (`File URL host must be "localhost" or empty`). Sources are still inlined in the maps.

  Why minor and not patch: the `exports` map blocks deep imports such as `@atomicjolt/lti-server/dist/libs/jwt`. Those paths were never documented and everything is re-exported from the main entry, so import from `@atomicjolt/lti-server` instead. The package is ESM-only: `require()` works only on Node versions that support requiring ESM (20.19+/22.12+), and Jest needs ESM support or a transform for it.

  - Fixed dependencies: `@atomicjolt/lti-client` was listed with the range `"@atomicjolt/lti-client"`, which isn't a version, and `@atomicjolt/lti-types` was missing even though lti-server imports runtime values from it. Both are now regular `^` ranges.

### Patch Changes

- f23afd5: Publish only what the package needs, and fix atomic-elements' types for `require()`.

  - **atomic-elements:**
    - `require()` now gets CommonJS type declarations (`dist/cjs/types`). Before, TypeScript read the types as ESM even for a `require()` of the CommonJS build ("masquerading as ESM" under `moduleResolution: node16` / `nodenext`).
    - The ESM type declarations move from `dist/types` to `dist/esm/types`, next to the ESM build. `types` and `exports` point to the new location.
    - The shipped `src/` no longer includes specs, stories, snapshots or Storybook pages.
  - **atomic-fuel:** ships only `libs/`, with sources inlined in its source maps. It used to ship everything, including `src/`, `docs/`, test helpers and stale build output.
  - **lti-client:** no longer ships tests, test mocks or stale build output (`dist/packages`, `dist/src`).
  - **lti-server:** no longer compiles its tests into `dist/`.
  - **lti-components:** no longer ships its test files.

  Every package built with `tsc` now clears its output directory before building, so output left over from an earlier build can't be published.

- 8e5c595: Package metadata fixes from publint.

  - **hooks, jsonforms, forms, canvas-client:** add an `exports` map (the entry point and its types, plus `./package.json`), so Node resolves the ESM build through `exports`. Paths other than the package root and `./package.json` can no longer be imported, which is why these are minor releases.
  - **atomic-elements:** also exports `./package.json`.
  - **All packages:** declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.
  - **atomic-fuel, lti-types, lti-client:** declare `"type": "commonjs"` explicitly.
  - **hooks:** add `"sideEffects": false`, so bundlers can tree-shake unused hooks.
  - **atomic-fuel:** use the `git+https` form of the repository URL.

- Updated dependencies [f23afd5]
- Updated dependencies [8e5c595]
  - @atomicjolt/lti-client@2.7.2
  - @atomicjolt/lti-types@1.2.9

## 3.3.3

### Patch Changes

- Fixed some type issues in Atomic Elements
