---
"@atomicjolt/jsonforms": patch
---

A `number` or `integer` field with `enum` or `oneOf` choices now renders as a dropdown, as a string field with choices does. It used to tie with the number control and render as a number input, showing the stored value (such as `1`) instead of its title. This also covers nullable types such as `["number", "null"]`, and cells.
