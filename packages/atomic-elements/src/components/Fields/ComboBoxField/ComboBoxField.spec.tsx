import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import { ComboBoxField } from ".";
import { Label } from "../Atoms/Label";
import { Input } from "../Atoms/Input";
import { ComboInput } from "../ComboInput";
import { Popover } from "@components/Overlays/Popover";
import { ListBox } from "@components/Dropdowns/ListBox";
import { Item } from "@components/Collection";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

function renderComboBoxField(props: { size?: "full" | "small" } = {}) {
  return render(
    <ComboBoxField {...props}>
      <Label>Fruit</Label>
      <ComboInput>
        <Input />
      </ComboInput>
    </ComboBoxField>
  );
}

describe("ComboBoxField", () => {
  describe("size", () => {
    test("defaults to medium", () => {
      const { container } = renderComboBoxField();
      expect(container.querySelector(".aje-combobox")).toHaveClass("is-medium");
    });

    test.each(["full", "small"] as const)("size=%s overrides it", (size) => {
      const { container } = renderComboBoxField({ size });
      expect(container.querySelector(".aje-combobox")).toHaveClass(
        `is-${size}`
      );
      expect(container.querySelector(".aje-combobox")).not.toHaveClass(
        "is-medium"
      );
    });
  });
});

describeFieldStyleProps({
  rootClass: "aje-combobox",
  render: (props) => (
    <ComboBoxField {...props}>
      <Label>Label</Label>
      <ComboInput>
        <Input />
      </ComboInput>
      <Popover>
        <ListBox>
          <Item id="a">Apple</Item>
        </ListBox>
      </Popover>
    </ComboBoxField>
  ),
});
