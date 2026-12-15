---
"@atomicjolt/jsonforms": minor
---

**Breaking:** rename `useJsonForm` to `useAtomicForm`, and its `UseJsonFormOptions` / `UseJsonFormResult` types to `UseAtomicFormOptions` / `UseAtomicFormResult`. The old name was one letter away from `@jsonforms/react`'s `useJsonForms`, which reads the form state inside a renderer.
