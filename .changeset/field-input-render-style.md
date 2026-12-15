---
"@atomicjolt/atomic-elements": minor
---

Field inputs (`TextInput`, `NumberInput`, `TextAreaInput`, `SearchInput`, `FileInput`, `DateInput`, `TimeInput`, `DatePicker`, `Select`, `CustomSelect`, `MultiSelect`, `ComboBox` and `ChipGroup`) now accept `className` and `style` as functions of the field's status, `{ isDisabled, isInvalid, isReadOnly, isRequired }`, as well as plain values. `FileInput` now applies `style`, and `Select` applies `style` to its wrapper only, no longer to the inner `<select>` as well.

`SelectField`, `MultiSelectField`, `ComboBoxField` and `ChipGroupField` now pass their status to a `className` or `style` function; it was called with no values. `SelectField` and `MultiSelectField` used on their own now get their default `is-medium` size class.
