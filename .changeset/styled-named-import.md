---
"@atomicjolt/atomic-elements": patch
---

Use the named `styled` import from styled-components instead of the default import, so components work when Node (Jest, Vitest with externalized deps, SSR) loads styled-components' CJS build. Fixes "styled.div is not a function" in consumers.
