---
"@atomicjolt/atomic-elements": patch
---

- `Modal` and `ConfirmationModal` no longer pass `onOpenChange` and `defaultOpen` to the DOM, which made React warn about an unknown event handler (#370).
- A loading `Button` or `IconButton` no longer logs React Aria's missing-label warnings. An unlabelled `SpinnerLoader` is now decorative: its spinner is hidden from assistive technology instead of being an unnamed progress bar. `ProgressCircle` takes `aria-hidden` for this (#371).
- `RadioGroup` with `orientation="horizontal"` now lays its radios out in a row that wraps, instead of stacking them (#372).
