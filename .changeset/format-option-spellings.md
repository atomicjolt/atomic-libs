---
"@atomicjolt/jsonforms": patch
---

`options.format: "textarea"` and `options.format: "combobox"` now work as other spellings of `multi: true` and `autocomplete: true`, like `format: "radio"`. A string field with `format: "textarea"` renders a textarea (control and cell) and ignores `suggest`. An `enum` / `oneOf` field with `format: "combobox"` renders the filterable ComboBox.
