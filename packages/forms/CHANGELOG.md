# @atomicjolt/forms

## 6.4.0

### Minor Changes

- 8e5c595: Package metadata fixes from publint.

  - **hooks, jsonforms, forms, canvas-client:** add an `exports` map (the entry point and its types, plus `./package.json`), so Node resolves the ESM build through `exports`. Paths other than the package root and `./package.json` can no longer be imported, which is why these are minor releases.
  - **atomic-elements:** also exports `./package.json`.
  - **All packages:** declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.
  - **atomic-fuel, lti-types, lti-client:** declare `"type": "commonjs"` explicitly.
  - **hooks:** add `"sideEffects": false`, so bundlers can tree-shake unused hooks.
  - **atomic-fuel:** use the `git+https` form of the repository URL.

### Patch Changes

- dde692b: Make the ESM builds loadable by Node's ESM loader (Vitest, SSR, Node scripts): relative imports in `dist` now include `.js` extensions. The packages are built with `module`/`moduleResolution: "nodenext"`, so an extensionless relative import now fails the build.

  Publish the source alongside `dist` so the source maps resolve (tests, stories and testing helpers excluded). `@atomicjolt/forms` now ships `lib` (its actual source) instead of the demo app in `src`.

  `@atomicjolt/atomic-elements`: the emitted declaration files now use `.js` extensions on relative imports, so TypeScript projects using `moduleResolution: "node16"`/`"nodenext"` see the package's exports.

## 6.3.0

### Minor Changes

- 2ce8fc6: Add form wrappers for the rest of the atomic-elements inputs and fields: `Form.SearchInput`, `Form.SearchField`, `Form.DateInput`, `Form.DateField`, `Form.DatePicker`, `Form.TimeInput`, `Form.FileInput`, `Form.SelectField`, `Form.MultiSelectField`, `Form.ComboBoxField`, `Form.ChipGroup` and `Form.ChipGroupField`. Date and time fields store their `@internationalized/date` values as-is, `FileInput` stores the selected `File`, and the multi-selection fields store an array of keys. Also exports the `DateValue` and `TimeValue` types and adds a vitest test suite.

  The `@atomicjolt/atomic-elements` peer dependency is now `^3.13.0`, which these wrappers need (`DateField` and the `FileInput` fixes first shipped there).

### Patch Changes

- b80cf09: Avoid spreading Sets (`[...set]`), which bundlers that transpile spread in "loose" mode (such as Docusaurus's Babel setup) turn into an array containing the Set itself. In atomic-elements this crashed `createTheme` with `Color scheme "[object Set]" needs a mode`; in forms it affected multi-select values.
- 2ffbe66: Every `Form.*` component now has a display name matching its usage (`Form.TextInput`, `Form.Item`, ...), so React DevTools and Storybook code snippets show how to write it. The atomic-elements components `Form` re-exports (`Item`, `Section`, `Radio`, `Input`, `Label`, `Message`) go through thin wrappers so their original names are unchanged.
- 4f586c7: - Inputs now get their react-hook-form field `name`, so native form submission and autofill see them.
  - Inside a composed field (`Form.TextField`, `Form.NumberField`, `Form.SearchField`, `Form.DateField`, `Form.SelectField`, `Form.MultiSelectField`, `Form.ComboBoxField`, `Form.ChipGroupField`), `<Form.ErrorMessage />` with no children shows the field's validation message. Explicit children still win.

## 6.2.0

### Minor Changes

- 3e25d70: Add `Form.Input`, `Form.Label`, `Form.Message` and `Form.ErrorMessage`, matching atomic-elements' canonical names. `Form.FieldInput`, `Form.FieldLabel`, `Form.FieldMessage` and `Form.FieldErrorMessage` still work but are deprecated.

## 6.1.0

### Minor Changes

- Updated dependencies [cfde616]
- Updated dependencies [87c8d93]
- Updated dependencies [6401d5b]
  - @atomicjolt/atomic-elements@3.11.0

## 6.0.0

### Patch Changes

- Updated dependencies [69e186c]
- Updated dependencies [09a8b53]
- Updated dependencies [5604039]
- Updated dependencies [caf792f]
- Updated dependencies [17dbec3]
  - @atomicjolt/atomic-elements@3.10.0

## 5.0.0

### Patch Changes

- Updated dependencies [f9adc5c]
  - @atomicjolt/atomic-elements@3.9.0

## 4.0.0

### Patch Changes

- Updated dependencies
- Updated dependencies
- Updated dependencies
  - @atomicjolt/atomic-elements@3.8.0

## 3.7.3

### Patch Changes

- Fixed some type issues in Atomic Elements
- Updated dependencies
  - @atomicjolt/atomic-elements@3.7.3

## 3.7.2

### Patch Changes

- Upgrade styled-components to latest version
- Updated dependencies
  - @atomicjolt/atomic-elements@3.7.2

## 3.7.1

### Patch Changes

- Upgrade to TS 6
- Updated dependencies
  - @atomicjolt/atomic-elements@3.7.1

## 3.7.0

### Patch Changes

- Updated dependencies [d2056fa]
  - @atomicjolt/atomic-elements@3.7.0

## 3.6.0

### Patch Changes

- Updated dependencies
  - @atomicjolt/atomic-elements@3.6.0

## 3.5.0

### Patch Changes

- Updated dependencies [a877896]
  - @atomicjolt/atomic-elements@3.5.0

## 3.4.0

Updated versioning to be in sync with atomic-elements, this doesn't actually have any breaking changes.

### Patch Changes

- Updated dependencies [adfd9dd]
- Updated dependencies [7b7b134]
- Updated dependencies [57f6553]
  - @atomicjolt/atomic-elements@3.4.0

## 2.2.3

### Patch Changes

- 64974e4: Include original TS files in NPM package for sourcemaps
- Updated dependencies [73a1289]
  - @atomicjolt/atomic-elements@3.3.3

## 2.2.2

### Patch Changes

- Updated dependencies
  - @atomicjolt/atomic-elements@3.3.2

## 2.2.1

### Patch Changes

- Update packages to support React 19
- Updated dependencies
  - @atomicjolt/atomic-elements@3.3.1

## 2.2.0

### Patch Changes

- 4a7a921: Fix TextAreaInput when controlled
- Updated dependencies [eafb4a5]
- Updated dependencies [f3c717b]
- Updated dependencies [4a7a921]
- Updated dependencies [a8d00be]
- Updated dependencies [6137afa]
- Updated dependencies [1e1d5f7]
- Updated dependencies [124e09a]
- Updated dependencies [b7c56cd]
  - @atomicjolt/atomic-elements@3.3.0

## 2.1.0

### Patch Changes

- Updated dependencies
  - @atomicjolt/atomic-elements@3.2.0

## 2.0.0

### Patch Changes

- Updated dependencies
  - @atomicjolt/atomic-elements@3.1.0

## 1.0.0

### Patch Changes

- Updated dependencies [e21c8b9]
- Updated dependencies [931a039]
- Updated dependencies [c076cd9]
- Updated dependencies [dfcd64c]
- Updated dependencies [9b182df]
- Updated dependencies [9cb9847]
- Updated dependencies [33c46e0]
  - @atomicjolt/atomic-elements@3.0.0
