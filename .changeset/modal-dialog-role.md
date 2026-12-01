---
"@atomicjolt/atomic-elements": patch
---

`Modal` is announced as a dialog. It now has `role="dialog"` and is labelled by its `Modal.Title`, so screen readers say it's a dialog and read its title. A modal without a `Modal.Title` can be named with `aria-label`. `ConfirmationModal` and `ErrorModal` are labelled by their `title`.
