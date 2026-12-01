---
"@atomicjolt/atomic-elements": patch
---

Build with Vite (library mode) instead of Rollup, and fix `require()`.

The package is `"type": "module"`, so Node loaded the CommonJS build at `dist/cjs/index.js` as ESM, and `require("@atomicjolt/atomic-elements")` returned an empty object. The CommonJS build is now `dist/cjs/index.cjs`, and `main` and `exports.require` point to it. `import` and the ESM build (`dist/esm`) are unchanged.

The output is otherwise equivalent: the same exports in both formats, the same external dependencies, and the same type declarations. Bundlers may tree-shake slightly better, because the code now carries `/* @__PURE__ */` annotations.
