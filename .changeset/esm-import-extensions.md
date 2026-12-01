---
"@atomicjolt/hooks": patch
"@atomicjolt/canvas-client": patch
"@atomicjolt/forms": patch
"@atomicjolt/jsonforms": patch
"@atomicjolt/atomic-elements": patch
---

Make the ESM builds loadable by Node's ESM loader (Vitest, SSR, Node scripts): relative imports in `dist` now include `.js` extensions. The packages are built with `module`/`moduleResolution: "nodenext"`, so an extensionless relative import now fails the build.

Publish the source alongside `dist` so the source maps resolve (tests, stories and testing helpers excluded). `@atomicjolt/forms` now ships `lib` (its actual source) instead of the demo app in `src`.

`@atomicjolt/atomic-elements`: the emitted declaration files now use `.js` extensions on relative imports, so TypeScript projects using `moduleResolution: "node16"`/`"nodenext"` see the package's exports.
