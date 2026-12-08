/**
 * Lets play functions click React Aria components in Firefox.
 *
 * `userEvent.click` dispatches pointer events with `pointerId: 1`. React Aria's
 * usePress calls `releasePointerCapture(e.pointerId)` on pointer down, and the
 * browser throws a NotFoundError when no active pointer has that id. Chrome's
 * mouse has id 1, so it passes there; Firefox's mouse has id 0, so the play
 * function fails with an unhandled error. Real clicks are unaffected.
 *
 * This ignores only that error, and only in the Storybook preview: releasing
 * capture from a pointer that has none has nothing to undo.
 */
export function enablePointerCaptureWorkaround() {
  if (typeof Element !== "undefined") {
    const release = Element.prototype.releasePointerCapture;
    Element.prototype.releasePointerCapture = function (pointerId: number) {
      try {
        release.call(this, pointerId);
      } catch (error) {
        if (
          !(error instanceof DOMException && error.name === "NotFoundError")
        ) {
          throw error;
        }
      }
    };
  }
}
