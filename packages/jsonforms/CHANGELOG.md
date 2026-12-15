# @atomicjolt/jsonforms

## 0.3.0

### Minor Changes

- 35eaa36: Add `AtomicArrayControl` (arrays of plain values) and `AtomicObjectArrayControl` (arrays of objects): an array whose items aren't a list of choices renders as a list, each item with the controls for its schema, plus buttons to add, remove and reorder items (none in a read-only form). Scalar items get one unlabelled control each, named "<label> 1", "<label> 2" for screen readers. Object items render every property in a `VerticalLayout`, or the UI schema in `options.detail` (scopes relative to the item). Errors on the array itself, such as `minItems`, show under the list. An array of `enum` / `oneOf` choices still renders as a multi-select; `options.format: "list"` renders it with this control instead, one select per item.

  The array's label is a heading (`options.headingLevel` / `options.headingSize`, default `h3` at size `"3"`) with a + button beside it to add an item. Object items each sit in a card with the move and remove buttons in its top right; screen readers name the card with the item schema's `title` (or the array's label) and its position. An empty list says "None yet. Use + to add one." ("None" when read-only).

- 877487b: Add a `clearedFields` option to `useJsonForm` for APIs that only update the keys they receive. A cleared field holds `undefined`, which JSON leaves out, so such an API kept the old value. `clearedFields: "empty"` submits a cleared field as `""` (strings), `[]` (arrays) or `null` (anything else); a function `(path, schema) => value` decides per field. Only fields that had a value when the form loaded count, nested objects are followed, and keys the schema doesn't describe are left alone. The form keeps `undefined` while editing, so `required` still applies. The default, `"omit"`, is unchanged. `fillClearedFields` is exported for use outside the hook.
- 6839e62: **Breaking:** rename `useJsonForm` to `useAtomicForm`, and its `UseJsonFormOptions` / `UseJsonFormResult` types to `UseAtomicFormOptions` / `UseAtomicFormResult`. The old name was one letter away from `@jsonforms/react`'s `useJsonForms`, which reads the form state inside a renderer.

### Patch Changes

- 9e9e4dc: A `format: "date-time"` field with `options.format: "date"` (JSON Forms' way to show a date-time as a date) now shows its date. It used to render the date control, which couldn't read an ISO instant, so the field showed empty. The date control now shows the instant's local date. A picked date is stored as an instant that keeps the time of day the field had, or local midnight if it was empty, so the value still matches `date-time`. Plain `format: "date"` fields still store `YYYY-MM-DD`.
- bbb3f0c: `options.format: "textarea"` and `options.format: "combobox"` now work as other spellings of `multi: true` and `autocomplete: true`, like `format: "radio"`. A string field with `format: "textarea"` renders a textarea (control and cell) and ignores `suggest`. An `enum` / `oneOf` field with `format: "combobox"` renders the filterable ComboBox.
- 6d9de21: An array whose items are an `enum` or a `oneOf` of consts now renders as a multi-select whether or not it has `uniqueItems: true`. Without `uniqueItems` nothing rendered it, so it showed the dev fallback. A multi-select can't hold a value twice, so editing such a field drops repeated values.
- 843ecb7: A `number` or `integer` field with `enum` or `oneOf` choices now renders as a dropdown, as a string field with choices does. It used to tie with the number control and render as a number input, showing the stored value (such as `1`) instead of its title. This also covers nullable types such as `["number", "null"]`, and cells.
- 56469f1: `createAtomicAjv` validates a `oneOf` of schemas again. Its `oneOf` replacement only compared the value with each option's `const`, so a `oneOf` whose options are schemas (`[{ type: "string", format: "email" }, { type: "string", maxLength: 0 }]`) rejected every value. Lists of choices (every option has a `const`) are still checked against the consts, and lists over `LARGE_ONEOF_THRESHOLD` are still skipped. Any other `oneOf` now needs the value to match exactly one option, as in JSON Schema.

## 0.2.0

### Minor Changes

- 19b1309: Controls now share one default width. Every control and cell with a width (text, textarea, number, select, combobox, multi-select, date, time and date-time) defaults to `size: "full"`, so it follows its layout: equal columns in a `HorizontalLayout`, the panel in a `Card`, the cell in a table. Previously the text control filled its column while the others used their fixed `"medium"` width. CheckBox, ToggleSwitch and RadioGroup have no width and are unchanged.

  - `options.trim: true` (as in the material renderers) gives a field its compact `"medium"` width. That width depends on the component (200px for most inputs, 300px for a textarea, 230px for a time input).
  - `options.props.size` sets any size for one field and wins over both.

  The text control now renders atomic-elements' `TextInput` (`TextAreaInput` for `options.multi`) instead of the composed `TextField`, matching the other controls. The text cell stays on the composed `TextField`, rendering only the input. `useControlProps` takes a `{ sized: false }` option for components with no width.

- 56e1081: `useJsonForm` returns `showErrors`: `false` until a submit is blocked, then `true` until `reset()`. Use it to render an error summary for errors no control shows (fields hidden by a rule, left out of the uischema, or root-level errors).
- d5a493f: Add a free-text combobox: `options.suggest: string[]` on a plain `string` field renders a ComboBox that offers the suggestions but stores whatever is typed.
- 8e5c595: Package metadata fixes from publint.

  - Add an `exports` map (the entry point and its types, plus `./package.json`), so Node resolves the ESM build through `exports`. Paths other than the package root and `./package.json` can no longer be imported, which is why this is a minor release.
  - Declare `engines.node: ">=20.19.0"`. That is the first Node 20 release that can `require()` ESM-only packages.

### Patch Changes

- dde692b: Make the ESM build loadable by Node's ESM loader (Vitest, SSR, Node scripts): relative imports in `dist` now include `.js` extensions. The package is built with `module`/`moduleResolution: "nodenext"`, so an extensionless relative import now fails the build.

  Publish the source alongside `dist` so the source maps resolve (tests, stories and testing helpers excluded).

- 2a03a85: `useJsonForm` no longer writes schema defaults into the `data` you pass it. Defaults are applied to a copy, and `isDirty` / `reset()` use that copy, so a key filled from `default` doesn't count as a change.
- e79367d: Checkbox and toggle controls respect `options.props.label` / `options.props.message`, and number controls keep integer formatting when `type` is an array such as `["integer", "null"]`.

## 0.1.0

### Minor Changes

- 60b6254: New package: JSON Forms renderers built on atomic-elements. Includes controls for text, number, boolean (checkbox / toggle), enum and oneOf (select / radio / combobox), multi-select enum arrays, date, time and date-time, with matching cells; default layouts; a dev fallback renderer, `createAtomicAjv`, a default error translator, `fieldError`, and the `useJsonForm` hook.
