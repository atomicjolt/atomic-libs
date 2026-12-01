---
"@atomicjolt/lti-server": minor
---

Declare the package as ESM so Node can load it. `dist` was always ESM syntax, but `package.json` had no `"type"`, so Node treated it as CommonJS and failed with "Cannot use import statement outside a module" (bundlers and Vitest hid this).

- `"type": "module"`, compiled with `module`/`moduleResolution: "nodenext"`, and relative imports now carry `.js` extensions so Node's ESM resolver can follow them.
- Added an `exports` map (`types` + `default`) for the main entry, plus `./package.json`.
- Removed `sourceRoot: "/"` from the build. It made source maps resolve sources as `//libs/oidc.ts`, which Jest parses as a file URL with host `libs` and crashes on (`File URL host must be "localhost" or empty`). Sources are still inlined in the maps.

Why minor and not patch: the `exports` map blocks deep imports such as `@atomicjolt/lti-server/dist/libs/jwt`. Those paths were never documented and everything is re-exported from the main entry, so import from `@atomicjolt/lti-server` instead. The package is ESM-only: `require()` works only on Node versions that support requiring ESM (20.19+/22.12+), and Jest needs ESM support or a transform for it.
- Fixed dependencies: `@atomicjolt/lti-client` was listed with the range `"@atomicjolt/lti-client"`, which isn't a version, and `@atomicjolt/lti-types` was missing even though lti-server imports runtime values from it. Both are now regular `^` ranges.
