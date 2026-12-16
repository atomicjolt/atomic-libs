import { describe, test, expect } from "vitest";
import { render } from "@testing-library/react";
import { Popover } from "@components/Overlays/Popover";
import { ListBox } from "@components/Dropdowns/ListBox";
import { Item } from "@components/Collection";
import { SelectField } from ".";
import { Button } from "@components/Buttons/Button";
import { Label } from "../Atoms/Label";
import { describeFieldStyleProps } from "../../../test/fieldStyleProps";

describe("SelectField", () => {
  describe("matches snapshots", () => {
    test("when closed", () => {
      const result = render(
        <SelectField>
          <Button variant="dropdown">
            <SelectField.Value />
          </Button>
          <Popover>
            <ListBox>
              <Item>Item 1</Item>
              <Item>Item 2</Item>
              <Item>Item 3</Item>
            </ListBox>
          </Popover>
        </SelectField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });

    test("when open", () => {
      const result = render(
        <SelectField isOpen>
          <Button variant="dropdown">
            <SelectField.Value />
          </Button>
          <Popover>
            <ListBox>
              <Item>Item 1</Item>
              <Item>Item 2</Item>
              <Item>Item 3</Item>
            </ListBox>
          </Popover>
        </SelectField>
      );
      expect(result.asFragment()).toMatchSnapshot();
    });
  });
});

describeFieldStyleProps({
  rootClass: "aje-select",
  render: (props) => (
    <SelectField {...props}>
      <Label>Label</Label>
      <Button variant="dropdown">
        <SelectField.Value />
      </Button>
      <Popover>
        <ListBox>
          <Item id="a">Apple</Item>
        </ListBox>
      </Popover>
    </SelectField>
  ),
});
