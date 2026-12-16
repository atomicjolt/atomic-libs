import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Popover } from "@components/Overlays/Popover";
import { ListBox } from "@components/Dropdowns/ListBox";
import { Item } from "@components/Collection";
import { Button } from "@components/Buttons/Button";
import { MultiSelectField } from ".";
import { Label } from "../Atoms/Label";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describe("MultiSelectField", () => {
  describe("matches snapshots", () => {
    test("when closed", () => {
      const result = render(
        <MultiSelectField>
          <Button variant="dropdown">Open up</Button>
          <Popover>
            <ListBox>
              <Item>Item 1</Item>
              <Item>Item 2</Item>
              <Item>Item 3</Item>
            </ListBox>
          </Popover>
        </MultiSelectField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });

    test("when open", () => {
      const result = render(
        <MultiSelectField isOpen>
          <Button variant="dropdown">Open up</Button>
          <Popover>
            <ListBox>
              <Item>Item 1</Item>
              <Item>Item 2</Item>
              <Item>Item 3</Item>
            </ListBox>
          </Popover>
        </MultiSelectField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });
  });

  describe("size", () => {
    const renderMultiSelectField = (size?: "full" | "small") =>
      render(
        <MultiSelectField size={size}>
          <Button variant="dropdown">Open up</Button>
          <Popover>
            <ListBox>
              <Item>Item 1</Item>
            </ListBox>
          </Popover>
        </MultiSelectField>
      );

    // Like SelectField, the size reaches the trigger button through
    // ButtonContext; the button is what sets the width.
    test("defaults to medium", () => {
      renderMultiSelectField();
      expect(screen.getByRole("button")).toHaveClass("is-medium");
    });

    test.each(["full", "small"] as const)("size=%s overrides it", (size) => {
      const { container } = renderMultiSelectField(size);
      expect(container.querySelector(".aje-multiselect")).toHaveClass(
        `is-${size}`
      );
      expect(screen.getByRole("button")).toHaveClass(`is-${size}`);
      expect(screen.getByRole("button")).not.toHaveClass("is-medium");
    });
  });
});

describeFieldStyleProps({
  rootClass: "aje-multiselect",
  render: (props) => (
    <MultiSelectField {...props}>
      <Label>Label</Label>
      <Button variant="dropdown">Open</Button>
      <Popover>
        <ListBox>
          <Item id="a">Apple</Item>
        </ListBox>
      </Popover>
    </MultiSelectField>
  ),
});
