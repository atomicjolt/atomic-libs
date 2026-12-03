# @atomicjolt/atomic-fuel

## 7.0.6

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

## 7.0.5

### Patch Changes

- Upgrade to TS 6

## 7.0.4

### Patch Changes

- 2192ed9: Bumped minimum version of superagent

## 7.0.2

### Patch Changes

- Updated redux version depdenency

## 7.0.1

### Patch Changes

- Update packages to support React 19
