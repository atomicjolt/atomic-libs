---
"@atomicjolt/canvas-client": patch
---

`ResizeIframe`, `useResizeHandler` and `watchForResize` are now re-exported from `@atomicjolt/lti-client`, where they moved, so `ResizeIframe` also makes room for open atomic-elements popovers the frame cuts short. Import them from `@atomicjolt/lti-client` (`/react` for the component and hook) instead: the next major version removes them from here. Needs `@atomicjolt/lti-client` 2.8 or later.
