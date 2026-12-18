import { beforeEach, describe, expect, it } from "vitest";
import { popoverFrameHeight } from "./popover_frame_height";

interface Placement {
  top: number;
  height: number;
  /** The style.maxHeight React Aria gave it */
  maxHeight: number;
  /** The maxHeight prop it was given, as Selects are */
  ownMaxHeight?: number;
  up?: boolean;
}

// Places a popover, as React Aria does when it opens and when the frame changes
function place(
  popover: HTMLElement,
  { top, height, maxHeight, ownMaxHeight, up = false }: Placement
) {
  popover.style.maxHeight = `${maxHeight}px`;
  popover.dataset.placement = up ? "top" : "bottom";
  if (ownMaxHeight) popover.dataset.maxHeight = `${ownMaxHeight}`;
  Object.defineProperty(popover, "offsetTop", {
    value: top,
    configurable: true,
  });
  Object.defineProperty(popover, "offsetHeight", {
    value: height,
    configurable: true,
  });
}

// An open popover as React Aria placed it, with `fullHeight` of content
function openPopover({
  fullHeight,
  ...placement
}: Placement & { fullHeight?: number }) {
  const popover = document.createElement("div");
  popover.className = "aje-popover";
  Object.defineProperty(popover, "offsetParent", { value: null });
  Object.defineProperty(popover, "scrollHeight", {
    value: fullHeight ?? placement.height,
  });
  place(popover, placement);
  document.body.appendChild(popover);
  return popover;
}

// A menu that fits above its button
const FITS_ABOVE = { top: 35, height: 236, maxHeight: 259, up: true };
// Cut short below its button
const CUT_BELOW = { top: 300, height: 138, maxHeight: 138 };
// Cut short above its button
const CUT_ABOVE = { top: 12, height: 194, maxHeight: 194, up: true };

// A frame that ends just below a popover at `top`, `height` tall
const ends = (top: number, height: number) => top + height + 28;

describe("popoverFrameHeight", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("needs no room when no popover is open", () => {
    expect(popoverFrameHeight()).toBe(0);
  });

  it("needs no room for a menu that fits above its button", () => {
    openPopover(FITS_ABOVE);

    expect(popoverFrameHeight()).toBe(0);
  });

  it("needs no room for a Select held to its own maxHeight", () => {
    openPopover({
      top: 100,
      height: 300,
      maxHeight: 300,
      ownMaxHeight: 300,
      fullHeight: 2500,
    });

    expect(popoverFrameHeight()).toBe(0);
  });

  it("makes room for all of a popover cut short below its button", () => {
    openPopover({ ...CUT_BELOW, fullHeight: 896 });

    expect(popoverFrameHeight()).toBe(ends(300, 896));
  });

  it("makes room below its button for one cut short above it", () => {
    openPopover({ ...CUT_ABOVE, fullHeight: 896 });

    expect(popoverFrameHeight()).toBe(ends(12 + 194 + 100, 896));
  });

  it("makes room for a Select the frame cuts short below its own maxHeight", () => {
    openPopover({ ...CUT_BELOW, ownMaxHeight: 300, fullHeight: 2500 });

    expect(popoverFrameHeight()).toBe(ends(300, 2500));
  });

  it("keeps that room while the popover is open, then needs none", () => {
    const popover = openPopover({ ...CUT_BELOW, fullHeight: 896 });
    popoverFrameHeight();
    // it fits in the taller frame
    place(popover, { top: 300, height: 896, maxHeight: 912 });

    expect(popoverFrameHeight()).toBe(ends(300, 896));

    popover.remove();
    expect(popoverFrameHeight()).toBe(0);
  });

  it("settles on where a Select ends once its own maxHeight holds it back", () => {
    const popover = openPopover({
      ...CUT_BELOW,
      ownMaxHeight: 300,
      fullHeight: 2500,
    });
    popoverFrameHeight();
    place(popover, {
      top: 300,
      height: 300,
      maxHeight: 300,
      ownMaxHeight: 300,
    });

    expect(popoverFrameHeight()).toBe(ends(300, 300));
  });

  it("does not settle while the popover is still above its button", () => {
    const popover = openPopover({
      ...CUT_ABOVE,
      ownMaxHeight: 300,
      fullHeight: 2500,
    });
    const needed = popoverFrameHeight();
    place(popover, { ...CUT_ABOVE, maxHeight: 300, ownMaxHeight: 300 });

    expect(popoverFrameHeight()).toBe(needed);
  });

  it("makes room for a submenu cut short", () => {
    openPopover(FITS_ABOVE);
    openPopover({ ...CUT_BELOW, fullHeight: 400 });

    expect(popoverFrameHeight()).toBe(ends(300, 400));
  });
});
