---
"@atomicjolt/atomic-elements": minor
---

Add drag and drop to `Table`, as in react-aria-components. Pass the hooks from the new `useDragAndDrop` to `Table`'s `dragAndDropHooks` and put an `<IconButton slot="drag" />` in each row. Rows then reorder by pointer or keyboard, and screen readers announce them. Drop indicators show between rows. `Table.Row` now forwards its ref to the `<tr>`.

The package now ships `LICENSE-APACHE-2.0`, with the Apache 2.0 notice for the files adapted from react-aria-components.
