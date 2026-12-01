---
"@atomicjolt/jsonforms": patch
---

Checkbox and toggle controls respect `options.props.label` / `options.props.message`, and number controls keep integer formatting when `type` is an array such as `["integer", "null"]`.
