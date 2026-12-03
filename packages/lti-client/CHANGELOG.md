# @atomicjolt/lti-client

## 2.7.2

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

## 2.7.1

### Patch Changes

- Upgrade to TS 6
- Updated dependencies
  - @atomicjolt/lti-types@1.2.8

## 2.7.0

### Minor Changes

- Added API for performing post-message communication with the LTI platform: https://atomicjolt.github.io/atomic-libs/lti-client/PostMessage/PostMessageClient
