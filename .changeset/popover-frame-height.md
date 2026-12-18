---
"@atomicjolt/atomic-elements": minor
---

New `popoverFrameHeight()` returns how tall an LTI tool's iframe must be for the open popovers, or 0 when they fit. A tool's frame-height function takes the larger of it and the content's height. It asks for room only for a popover the frame cuts short: growing the frame for one that fits slid an upward menu over its button, and the click that opened it could pick its last item. A `Popover` now has `data-placement` (the side of its trigger it opened on) and `data-max-height` (the `maxHeight` it was given).
