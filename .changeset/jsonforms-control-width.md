---
"@atomicjolt/jsonforms": minor
---

Controls now share one default width. Every control and cell with a width (text, textarea, number, select, combobox, multi-select, date, time and date-time) defaults to `size: "full"`, so it follows its layout: equal columns in a `HorizontalLayout`, the panel in a `Card`, the cell in a table. Previously the text control filled its column while the others were 200px. CheckBox, ToggleSwitch and RadioGroup have no width and are unchanged.

- `options.trim: true` (as in the material renderers) gives a field the compact `"medium"` (200px) width.
- `options.props.size` sets any size for one field and wins over both.

The text control and cell now render atomic-elements' `TextInput` (`TextAreaInput` for `options.multi`) instead of the composed `TextField`, matching the other controls. `useControlProps` takes a `{ sized: false }` option for components with no width.
