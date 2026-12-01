---
"@atomicjolt/jsonforms": patch
---

`useJsonForm` no longer writes schema defaults into the `data` you pass it. Defaults are applied to a copy, and `isDirty` / `reset()` use that copy, so a key filled from `default` doesn't count as a change.
