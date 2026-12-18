// Space left below a popover the frame is grown for
const MARGIN = 28;
// Room for the trigger of a popover that opened upward: it flips below it in
// the taller frame
const TRIGGER = 100;
// The least the frame grows by for a popover it cuts short
const MIN_GROWTH = 250;

// Open atomic-elements popovers (.aje-popover) the frame has been grown for: the height each needs, and
// whether it has settled
const grown = new WeakMap<HTMLElement, { height: number; settled?: boolean }>();

// Top of an element in the document, from layout: unlike
// getBoundingClientRect, not moved by the scale animation a popover opens with
function documentTop(element: HTMLElement) {
  let top = 0;
  for (
    let node: HTMLElement | null = element;
    node;
    node = node.offsetParent as HTMLElement | null
  ) {
    top += node.offsetTop;
  }
  return top;
}

type Place = ReturnType<typeof measure>;

// Where a popover is and what holds its height back. React Aria caps a
// popover's height (style.maxHeight) at the room it has on its side of its
// trigger, so it scrolls, or at the maxHeight it was given, as Selects are:
// the frame cuts it short only in the first case. An atomic-elements Popover
// marks the side it opened on (data-placement) and the maxHeight it was given
// (data-max-height).
function measure(popover: HTMLElement) {
  const maxHeight = parseFloat(popover.style.maxHeight);
  const ownMaxHeight = parseFloat(popover.dataset.maxHeight ?? "");
  const height = popover.offsetHeight;
  return {
    height,
    top: documentTop(popover),
    opensUp: popover.dataset.placement === "top",
    capped: height >= maxHeight - 1,
    byFrame: !(maxHeight >= ownMaxHeight - 1),
  };
}

// How tall the frame must be to show all of a popover the frame cuts short
function neededFor(popover: HTMLElement, { height, top, opensUp }: Place) {
  // Its full height: the popover scrolls, or a raised Card inside it does
  let fullHeight = popover.scrollHeight;
  for (const child of Array.from(popover.children)) {
    fullHeight = Math.max(fullHeight, child.scrollHeight);
  }

  const start = opensUp ? top + height + TRIGGER : top;
  return Math.max(fullHeight + MIN_GROWTH, start + fullHeight + MARGIN);
}

/**
 * How tall an LTI tool's iframe must be for the open atomic-elements popovers,
 * or 0 if they need no room. Popovers are portaled to the body, outside the
 * content a tool measures, so a tool's frame-height function takes the larger
 * of this and its content's height. `ResizeIframe` from
 * `@atomicjolt/lti-client/react` does this for you.
 *
 * It asks for room only for a popover the frame cuts short. Growing the frame
 * for one that fits moves that popover: the LMS resizes the frame a few frames
 * later, and a menu that opened upward is placed from the frame's bottom edge,
 * so it slides down over its button until React Aria repositions it, and the
 * mouseup of the click that opened it can pick its last item.
 *
 * It keeps the grown height while the popover is open, and settles on where it
 * ends once its own `maxHeight` is what holds it back.
 */
export function popoverFrameHeight() {
  let size = 0;
  const popovers = document.getElementsByClassName("aje-popover");
  for (const popover of Array.from(popovers) as HTMLElement[]) {
    const entry = grown.get(popover);
    if (!entry?.settled) {
      const place = measure(popover);
      if (!entry && place.capped && place.byFrame) {
        grown.set(popover, { height: neededFor(popover, place) });
      } else if (entry && place.capped && !place.byFrame && !place.opensUp) {
        // Not while it opens upward: until React Aria moves it below its
        // trigger in the taller frame, it keeps its old place, measured from
        // the frame's bottom
        grown.set(popover, {
          height: place.top + place.height + MARGIN,
          settled: true,
        });
      }
    }
    size = Math.max(size, grown.get(popover)?.height ?? 0);
  }
  return size;
}
