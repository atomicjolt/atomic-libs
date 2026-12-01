---
"@atomicjolt/hooks": minor
"@atomicjolt/jsonforms": minor
"@atomicjolt/forms": minor
"@atomicjolt/canvas-client": minor
"@atomicjolt/atomic-elements": patch
"@atomicjolt/atomic-fuel": patch
"@atomicjolt/lti-types": patch
"@atomicjolt/lti-client": patch
"@atomicjolt/lti-server": patch
"@atomicjolt/lti-components": patch
---

Package metadata fixes from publint.

- **hooks, jsonforms, forms, canvas-client:** add an `exports` map (the entry point and its types, plus `./package.json`), so Node resolves the ESM build through `exports`. Paths other than the package root and `./package.json` can no longer be imported, which is why these are minor releases.
- **atomic-elements:** also exports `./package.json`.
- **All packages:** declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.
- **atomic-fuel, lti-types, lti-client:** declare `"type": "commonjs"` explicitly.
- **hooks:** add `"sideEffects": false`, so bundlers can tree-shake unused hooks.
- **atomic-fuel:** use the `git+https` form of the repository URL.
