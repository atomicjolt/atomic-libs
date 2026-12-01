---
"@atomicjolt/atomic-elements": patch
---

`Loading` uses its `loadingLabel`. A custom label now reaches the components inside it (like `LoadingStatus`), and with no `loadingLabel` the hidden status region announces the default "Loading" instead of nothing.
