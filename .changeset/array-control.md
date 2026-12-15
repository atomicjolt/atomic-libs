---
"@atomicjolt/jsonforms": minor
---

Add `AtomicArrayControl` (arrays of plain values) and `AtomicObjectArrayControl` (arrays of objects): an array whose items aren't a list of choices renders as a list, each item with the controls for its schema, plus buttons to add, remove and reorder items (none in a read-only form). Scalar items get one unlabelled control each, named "<label> 1", "<label> 2" for screen readers. Object items render every property in a `VerticalLayout`, or the UI schema in `options.detail` (scopes relative to the item). Errors on the array itself, such as `minItems`, show under the list. An array of `enum` / `oneOf` choices still renders as a multi-select; `options.format: "list"` renders it with this control instead, one select per item.

The array's label is a heading (`options.headingLevel` / `options.headingSize`, default `h3` at size `"3"`) with a + button beside it to add an item. Object items each sit in a card with the move and remove buttons in its top right; screen readers name the card with the item schema's `title` (or the array's label) and its position. An empty list says "None yet. Use + to add one." ("None" when read-only).
