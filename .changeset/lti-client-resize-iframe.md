---
"@atomicjolt/lti-client": minor
---

The iframe resizer moved here from `@atomicjolt/canvas-client`, since `lti.frameResize` isn't specific to Canvas: `watchForResize` from `@atomicjolt/lti-client`, and the `ResizeIframe` component and `useResizeHandler` hook from the new `@atomicjolt/lti-client/react` entry (React is an optional peer dependency).

New `popoverFrameHeight()` returns how tall the iframe must be for the open atomic-elements popovers, or 0 when they fit, and `ResizeIframe` includes it. It asks for room only for a popover the frame cuts short: growing the frame for one that fits slid an upward menu over its button when the LMS resized the frame, and the click that opened it could pick its last item.
