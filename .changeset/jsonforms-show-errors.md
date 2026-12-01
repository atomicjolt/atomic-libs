---
"@atomicjolt/jsonforms": minor
---

`useJsonForm` returns `showErrors`: `false` until a submit is blocked, then `true` until `reset()`. Use it to render an error summary for errors no control shows (fields hidden by a rule, left out of the uischema, or root-level errors).
