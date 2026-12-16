import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import { TextField } from ".";
import { Label } from "../Atoms/Label";
import { Input } from "../Atoms/Input";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describe("TextField", () => {
  describe("size", () => {
    test("defaults to medium", () => {
      const { container } = render(
        <TextField>
          <Label>Name</Label>
          <Input />
        </TextField>
      );
      expect(container.firstElementChild).toHaveClass("is-medium");
    });

    test.each(["full", "small"] as const)("size=%s overrides it", (size) => {
      const { container } = render(
        <TextField size={size}>
          <Label>Name</Label>
          <Input />
        </TextField>
      );
      expect(container.firstElementChild).toHaveClass(`is-${size}`);
      expect(container.firstElementChild).not.toHaveClass("is-medium");
    });
  });
});

describeFieldStyleProps({
  rootClass: "aje-input__text",
  render: (props) => (
    <TextField {...props}>
      <Label>Label</Label>
      <Input />
    </TextField>
  ),
});
