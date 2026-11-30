import { CanvasAuthenticationForm, ResizeIframe, useResizeHandler, watchForResize } from "@atomicjolt/canvas-client";

describe("@atomicjolt/canvas-client", () => {
  it("exports its components and helpers", () => {
    expect(CanvasAuthenticationForm).toBeDefined();
    expect(ResizeIframe).toBeDefined();
    expect(typeof useResizeHandler).toBe("function");
    expect(typeof watchForResize).toBe("function");
  });
});
