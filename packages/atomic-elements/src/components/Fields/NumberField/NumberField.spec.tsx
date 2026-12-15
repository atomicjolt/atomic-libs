import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import { NumberField } from ".";
import { Label } from "../Atoms/Label";
import { Input } from "../Atoms/Input";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describe("NumberField", () => {
  describe("size", () => {
    test("defaults to medium", () => {
      const { container } = render(
        <NumberField>
          <Label>Amount</Label>
          <Input />
        </NumberField>
      );
      expect(container.firstElementChild).toHaveClass("is-medium");
    });

    test.each(["full", "small"] as const)("size=%s overrides it", (size) => {
      const { container } = render(
        <NumberField size={size}>
          <Label>Amount</Label>
          <Input />
        </NumberField>
      );
      expect(container.firstElementChild).toHaveClass(`is-${size}`);
      expect(container.firstElementChild).not.toHaveClass("is-medium");
    });
  });
});

describeFieldStyleProps({
  rootClass: "aje-input__number",
  render: (props) => (
    <NumberField {...props}>
      <Label>Label</Label>
      <Input />
    </NumberField>
  ),
});
