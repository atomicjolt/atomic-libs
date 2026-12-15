---
"@atomicjolt/jsonforms": patch
---

`createAtomicAjv` validates a `oneOf` of schemas again. Its `oneOf` replacement only compared the value with each option's `const`, so a `oneOf` whose options are schemas (`[{ type: "string", format: "email" }, { type: "string", maxLength: 0 }]`) rejected every value. Lists of choices (every option has a `const`) are still checked against the consts, and lists over `LARGE_ONEOF_THRESHOLD` are still skipped. Any other `oneOf` now needs the value to match exactly one option, as in JSON Schema.
