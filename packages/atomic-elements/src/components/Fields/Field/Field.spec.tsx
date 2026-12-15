import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import { Field } from ".";
import { Label } from "../Atoms/Label";
import { Input } from "../Atoms/Input";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describe("Field", () => {
  describe("size", () => {
    test("defaults to medium", () => {
      const { container } = render(
        <Field>
          <Label>Name</Label>
          <Input />
        </Field>
      );
      expect(container.firstElementChild).toHaveClass("is-medium");
    });

    test.each(["full", "auto"] as const)("size=%s overrides it", (size) => {
      const { container } = render(
        <Field size={size}>
          <Label>Name</Label>
          <Input />
        </Field>
      );
      expect(container.firstElementChild).toHaveClass(`is-${size}`);
      expect(container.firstElementChild).not.toHaveClass("is-medium");
    });
  });
});

describeFieldStyleProps({
  rootClass: "aje-field",
  render: (props) => (
    <Field {...props}>
      <Label>Label</Label>
      <Input />
    </Field>
  ),
});
