---
"@atomicjolt/lti-components": minor
---

Declare the package as ESM so Node can load it. `dist` was always ESM syntax, but `package.json` had no `"type"`, so Node treated it as CommonJS and failed with "Cannot use import statement outside a module" (bundlers and Vitest hid this).

- `"type": "module"`, compiled with `module`/`moduleResolution: "nodenext"`, and relative imports now carry `.js` extensions.
- Added an `exports` map (`types` + `default`) for the main entry, plus `./package.json`.
- Type declarations are now emitted next to the JavaScript in `dist/`, and `types` points at `dist/index.d.ts`. Previously `typings` pointed at a separate, hand-committed `types/` directory that could drift from `dist/`; that directory is removed.
- Added a `files` list (`dist`, `src`) so the published tarball contains the build output.

Why minor and not patch: the `exports` map blocks deep imports (for example `@atomicjolt/lti-components/dist/lti_launch_check`), and the old `types/` paths are gone. Import from `@atomicjolt/lti-components` instead. The package is ESM-only: `require()` works only on Node versions that support requiring ESM (20.19+/22.12+), and Jest needs ESM support or a transform for it.
