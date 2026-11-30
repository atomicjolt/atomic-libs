---
"@atomicjolt/forms": patch
---

Every `Form.*` component now has a display name matching its usage (`Form.TextInput`, `Form.Item`, ...), so React DevTools and Storybook code snippets show how to write it. The atomic-elements components `Form` re-exports (`Item`, `Section`, `Radio`, `Input`, `Label`, `Message`) go through thin wrappers so their original names are unchanged.
