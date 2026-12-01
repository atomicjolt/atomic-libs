import { describe, expect, test } from "vitest";
import { render } from "@testing-library/react";
// Imported from the public entry point: FormatList used to be left out of it.
import { FormatList } from "../../index";

describe("FormatList", () => {
  test("formats a list as a conjunction by default", () => {
    const { container } = render(
      <FormatList value={["red", "green", "blue"]} />
    );
    expect(container.textContent).toBe("red, green, and blue");
  });

  test("passes Intl.ListFormat options through", () => {
    const { container } = render(
      <FormatList type="disjunction" value={["red", "green"]} />
    );
    expect(container.textContent).toBe("red or green");
  });
});
