---
"@atomicjolt/jsonforms": patch
---

An array whose items are an `enum` or a `oneOf` of consts now renders as a multi-select whether or not it has `uniqueItems: true`. Without `uniqueItems` nothing rendered it, so it showed the dev fallback. A multi-select can't hold a value twice, so editing such a field drops repeated values.
