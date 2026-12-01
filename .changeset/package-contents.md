---
"@atomicjolt/atomic-elements": patch
"@atomicjolt/atomic-fuel": patch
"@atomicjolt/lti-client": patch
"@atomicjolt/lti-server": patch
"@atomicjolt/lti-components": patch
---

Publish only what the package needs, and fix atomic-elements' types for `require()`.

- **atomic-elements:**
  - `require()` now gets CommonJS type declarations (`dist/cjs/types`). Before, TypeScript read the types as ESM even for a `require()` of the CommonJS build ("masquerading as ESM" under `moduleResolution: node16` / `nodenext`).
  - The ESM type declarations move from `dist/types` to `dist/esm/types`, next to the ESM build. `types` and `exports` point to the new location.
  - The shipped `src/` no longer includes specs, stories, snapshots or Storybook pages.
- **atomic-fuel:** ships only `libs/`, with sources inlined in its source maps. It used to ship everything, including `src/`, `docs/`, test helpers and stale build output.
- **lti-client:** no longer ships tests, test mocks or stale build output (`dist/packages`, `dist/src`).
- **lti-server:** no longer compiles its tests into `dist/`.
- **lti-components:** no longer ships its test files.

Every package built with `tsc` now clears its output directory before building, so output left over from an earlier build can't be published.
