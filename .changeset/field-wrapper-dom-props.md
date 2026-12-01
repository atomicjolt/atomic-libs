---
"@atomicjolt/atomic-elements": patch
---

Composed fields no longer duplicate a caller-supplied `id` onto their wrapper. The `id` stays on the field's control (the input, or `SelectField`'s trigger), where the label points. `data-*` attributes (such as `data-testid`) now reach the wrapper of every composed field, including `NumberField`, `ComboBoxField`, `MultiSelectField`, `ChipGroupField` and `Field`, which previously dropped them.

Behavior change: anything that found a field's wrapper by its `id` (CSS like `#email-field`, or `getElementById` in tests) now gets the control instead. Use a `data-*` attribute or `className` to target the wrapper.
