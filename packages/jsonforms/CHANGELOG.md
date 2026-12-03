# @atomicjolt/jsonforms

## 0.2.0

### Minor Changes

- 19b1309: Controls now share one default width. Every control and cell with a width (text, textarea, number, select, combobox, multi-select, date, time and date-time) defaults to `size: "full"`, so it follows its layout: equal columns in a `HorizontalLayout`, the panel in a `Card`, the cell in a table. Previously the text control filled its column while the others used their fixed `"medium"` width. CheckBox, ToggleSwitch and RadioGroup have no width and are unchanged.

  - `options.trim: true` (as in the material renderers) gives a field its compact `"medium"` width. That width depends on the component (200px for most inputs, 300px for a textarea, 230px for a time input).
  - `options.props.size` sets any size for one field and wins over both.

  The text control now renders atomic-elements' `TextInput` (`TextAreaInput` for `options.multi`) instead of the composed `TextField`, matching the other controls. The text cell stays on the composed `TextField`, rendering only the input. `useControlProps` takes a `{ sized: false }` option for components with no width.

- 56e1081: `useJsonForm` returns `showErrors`: `false` until a submit is blocked, then `true` until `reset()`. Use it to render an error summary for errors no control shows (fields hidden by a rule, left out of the uischema, or root-level errors).
- d5a493f: Add a free-text combobox: `options.suggest: string[]` on a plain `string` field renders a ComboBox that offers the suggestions but stores whatever is typed.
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

- 2a03a85: `useJsonForm` no longer writes schema defaults into the `data` you pass it. Defaults are applied to a copy, and `isDirty` / `reset()` use that copy, so a key filled from `default` doesn't count as a change.
- e79367d: Checkbox and toggle controls respect `options.props.label` / `options.props.message`, and number controls keep integer formatting when `type` is an array such as `["integer", "null"]`.

## 0.1.0

### Minor Changes

- 60b6254: New package: JSON Forms renderers built on atomic-elements. Includes controls for text, number, boolean (checkbox / toggle), enum and oneOf (select / radio / combobox), multi-select enum arrays, date, time and date-time, with matching cells; default layouts; a dev fallback renderer, `createAtomicAjv`, a default error translator, `fieldError`, and the `useJsonForm` hook.
