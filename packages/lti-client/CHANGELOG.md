# @atomicjolt/lti-client

## 2.7.2

### Patch Changes

- f23afd5: Publish only what the package needs: it no longer ships tests, test mocks or stale build output (`dist/packages`, `dist/src`).

  The build now clears its output directory first, so output left over from an earlier build can't be published.

- 8e5c595: Package metadata fixes from publint.

  - Declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.
  - Declare `"type": "commonjs"` explicitly.

## 2.7.1

### Patch Changes

- Upgrade to TS 6
- Updated dependencies
  - @atomicjolt/lti-types@1.2.8

## 2.7.0

### Minor Changes

- Added API for performing post-message communication with the LTI platform: https://atomicjolt.github.io/atomic-libs/lti-client/PostMessage/PostMessageClient
