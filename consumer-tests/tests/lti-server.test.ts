/**
 * lti-server is server-side code: run it in Node, not jsdom.
 * @jest-environment node
 * @vitest-environment node
 */
import { buildToolConfiguration, validateIdTokenContents } from "@atomicjolt/lti-server";

describe("@atomicjolt/lti-server", () => {
  it("validates an ID token", () => {
    const errors = validateIdTokenContents({} as any, "https://tool.example.com/launch", false);
    expect(Array.isArray(errors)).toBe(true);
    expect(errors.length).toBeGreaterThan(0);
  });

  it("exports the tool configuration builder", () => {
    expect(typeof buildToolConfiguration).toBe("function");
  });
});
