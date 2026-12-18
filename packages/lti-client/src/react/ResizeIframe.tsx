import { useCallback, useMemo, useRef } from "react";
import { useResizeHandler } from "./useResizeHandler";
import { ResizeIframe as ResizeIframeClient } from "../libs/post_message";
import { popoverFrameHeight } from "../libs/resize/popover_frame_height";

const resizer = new ResizeIframeClient();

export interface ResizeIframeProps {
  /** A function to adjust the frame height. It receives the default: the height of the children, or more while an open popover needs room */
  getHeight?: (height: number) => number;
  /** A callback function to be called when the iframe is resized. If not provided it will send a postMessage to the parent frame to request a resize */
  onResize?: (height: number) => void;
  /** Whether to observe images loading */
  observeImages?: boolean;
  children?: React.ReactNode;
}

/**
 * A React component that keeps an LTI tool's iframe sized to its content, with
 * `lti.frameResize`. It also makes room for an open atomic-elements popover
 * that the frame cuts short (see `popoverFrameHeight`).
 *
 * @example
 * ```tsx
 * import { ResizeIframe } from "@atomicjolt/lti-client/react";
 *
 * function App() {
 *   return (
 *     <ResizeIframe>
 *      <div>Your content here</div>
 *     </ResizeIframe>
 *   );
 * }
 * ```
 */
export function ResizeIframe(props: ResizeIframeProps) {
  const { observeImages, children } = props;
  const ref = useRef<HTMLDivElement>(null);

  const onResize = props.onResize ?? resizer.resize.bind(resizer);
  const handleResize = useCallback(
    (height: number) => {
      if (ref.current) {
        onResize(height);
      }
    },
    [ref]
  );

  const defaultGetHeight = useCallback(() => {
    if (ref.current) {
      // Popovers are portaled to the body, outside the content measured here
      return Math.max(ref.current.offsetTop, popoverFrameHeight());
    }
    return 0;
  }, [ref]);

  const getHeight = useMemo(() => {
    if (props.getHeight) {
      return () => props.getHeight!(defaultGetHeight());
    }
    return defaultGetHeight;
  }, [props.getHeight]);

  useResizeHandler({
    onResize: handleResize,
    getHeight,
    observeImages,
  });

  return (
    <>
      {children}
      <div id="content-measuring-stick" ref={ref} />
    </>
  );
}
