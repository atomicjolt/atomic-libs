# @atomicjolt/atomic-fuel

## 7.0.6

### Patch Changes

- f23afd5: Publish only what the package needs: it ships only `libs/`, with sources inlined in its source maps. It used to ship everything, including `src/`, `docs/`, test helpers and stale build output.

  The build now clears its output directory first, so output left over from an earlier build can't be published.

- 8e5c595: Package metadata fixes from publint.

  - Declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.
  - Declare `"type": "commonjs"` explicitly.
  - Use the `git+https` form of the repository URL.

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
