import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import { SearchField } from ".";
import { Label } from "../Atoms/Label";
import { Input } from "../Atoms/Input";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describe("SearchField", () => {
  describe("size", () => {
    test("defaults to medium", () => {
      const { container } = render(
        <SearchField>
          <Label>Search</Label>
          <Input />
        </SearchField>
      );
      expect(container.firstElementChild).toHaveClass("is-medium");
    });

    test.each(["full", "large"] as const)("size=%s overrides it", (size) => {
      const { container } = render(
        <SearchField size={size}>
          <Label>Search</Label>
          <Input />
        </SearchField>
      );
      expect(container.firstElementChild).toHaveClass(`is-${size}`);
      expect(container.firstElementChild).not.toHaveClass("is-medium");
    });
  });
});

describeFieldStyleProps({
  rootClass: "aje-field__search",
  render: (props) => (
    <SearchField {...props}>
      <Label>Label</Label>
      <Input />
    </SearchField>
  ),
});
