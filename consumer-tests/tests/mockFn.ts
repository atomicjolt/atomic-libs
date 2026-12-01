// Jest passes `jest` into each module's scope; it isn't on globalThis.
declare const jest: { fn: () => any } | undefined;

/** A mock function from whichever runner (Vitest or Jest) is running. */
export function mockFn() {
  const g = globalThis as any;
  if (g.vi) return g.vi.fn();
  if (typeof jest !== "undefined") return jest.fn();
  throw new Error("mockFn: no Vitest or Jest runtime found");
}
