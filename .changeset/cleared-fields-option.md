---
"@atomicjolt/jsonforms": minor
---

Add a `clearedFields` option to `useJsonForm` for APIs that only update the keys they receive. A cleared field holds `undefined`, which JSON leaves out, so such an API kept the old value. `clearedFields: "empty"` submits a cleared field as `""` (strings), `[]` (arrays) or `null` (anything else); a function `(path, schema) => value` decides per field. Only fields that had a value when the form loaded count, nested objects are followed, and keys the schema doesn't describe are left alone. The form keeps `undefined` while editing, so `required` still applies. The default, `"omit"`, is unchanged. `fillClearedFields` is exported for use outside the hook.
