export {
  CanvasAuthenticationForm,
  type CanvasAuthenticationFormProps,
} from "./components/CanvasAuthenticationForm.js";
// The iframe resizer moved to @atomicjolt/lti-client; these re-exports go in
// the next major version
export {
  ResizeIframe,
  type ResizeIframeProps,
  useResizeHandler,
} from "@atomicjolt/lti-client/react";
export {
  watchForResize,
  type WatchForResizeOptions,
} from "@atomicjolt/lti-client";
