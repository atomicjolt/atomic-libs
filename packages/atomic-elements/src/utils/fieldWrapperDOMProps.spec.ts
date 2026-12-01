import { describe, test, expect } from "vitest";
import { fieldWrapperDOMProps } from "./fieldWrapperDOMProps";

describe("fieldWrapperDOMProps", () => {
  test("drops id", () => {
    expect(fieldWrapperDOMProps({ id: "email" })).not.toHaveProperty("id");
  });

  test("keeps data-* attributes", () => {
    expect(
      fieldWrapperDOMProps({ id: "email", "data-testid": "email-field" })
    ).toEqual({ "data-testid": "email-field" });
  });

  test("drops non-DOM props", () => {
    expect(
      fieldWrapperDOMProps({ label: "Email", isDisabled: true, size: "small" })
    ).toEqual({});
  });
});
