---
"@atomicjolt/atomic-elements": patch
---

Drop unused dependencies, and replace `react-transition-group` in `ToolTip`.

- **Removed dependencies:** `react-transition-group`, `tslib` and `@react-aria/grid`, which apps no longer install with atomic-elements.
- **`ToolTip`** fades in and out with React Aria's enter/exit animation hooks. It stays mounted until its CSS transition actually finishes, instead of for a fixed `transitionDuration`, and handles reopening mid-fade. `transitionDuration` still sets the fade's length.
- **State attributes:** the tooltip element now has `data-entering` while appearing and `data-exiting` while closing, and no attribute while open. `data-entered` and `data-exited` are no longer set, so custom CSS that used them should target the element without an attribute (open) or `[data-exiting]` instead.
