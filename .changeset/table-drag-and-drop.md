---
"@atomicjolt/atomic-elements": minor
---

Add drag and drop to `Table`, as in react-aria-components. Pass the hooks from the new `useDragAndDrop` to `Table`'s `dragAndDropHooks` and put an `<IconButton slot="drag" />` in each row. Rows then reorder by pointer or keyboard, and screen readers announce them. Drop indicators show between rows. `Table.Row` now forwards its ref to the `<tr>`.
