/** A mock function from whichever runner (Vitest or Jest) is running. */
export function mockFn() {
  const g = globalThis as any;
  return g.vi ? g.vi.fn() : g.jest.fn();
}
