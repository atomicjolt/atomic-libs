---
"@atomicjolt/jsonforms": minor
---

Controls now share one default width. Every control and cell with a width (text, textarea, number, select, combobox, multi-select, date, time and date-time) defaults to `size: "full"`, so it follows its layout: equal columns in a `HorizontalLayout`, the panel in a `Card`, the cell in a table. Previously the text control filled its column while the others used their fixed `"medium"` width. CheckBox, ToggleSwitch and RadioGroup have no width and are unchanged.

- `options.trim: true` (as in the material renderers) gives a field its compact `"medium"` width. That width depends on the component (200px for most inputs, 300px for a textarea, 230px for a time input).
- `options.props.size` sets any size for one field and wins over both.

The text control now renders atomic-elements' `TextInput` (`TextAreaInput` for `options.multi`) instead of the composed `TextField`, matching the other controls. The text cell stays on the composed `TextField`, rendering only the input. `useControlProps` takes a `{ sized: false }` option for components with no width.
