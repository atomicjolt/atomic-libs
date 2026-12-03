import preview from "#.storybook/preview";
import { FieldStateControls } from "@sb/helpers";
import { MultiSelectField } from ".";
import { dropdown, listbox } from "@styles/theme/component";
import { Label } from "../Atoms/Label";
import { Message } from "../Atoms/Message";
import { Popover } from "@components/Overlays/Popover";
import { ListBox } from "@components/Dropdowns/ListBox";
import { ErrorMessage } from "../Atoms/ErrorMessage";
import { Item } from "@components/Collection";
import { Button } from "@components/Buttons/Button";
import { MaterialIcon } from "@components/Icons/MaterialIcon";

const meta = preview.meta({
  title: "Fields/MultiSelectField",
  component: MultiSelectField,
  parameters: {
    layout: "centered",
    cssprops: { dropdown, listbox },
  },
  // Each story renders its own children.
  args: {
    children: undefined,
  },
  argTypes: {
    // Not InputControls: MultiSelectField has no label / error / message props
    // (they're child components) and doesn't use placeholder.
    ...FieldStateControls,
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
    selectedKeys: {
      control: "multi-select",
      description:
        "Control the value of the selected keys in a controlled component",
      options: ["1", "2", "3"],
    },
    defaultSelectedKeys: {
      control: false,
      description:
        "Control the value of the selected keys in an uncontrolled component",
    },
    children: {
      control: false,
    },
    isOpen: {
      control: "boolean",
      description: "Control the open state of the menu",
    },
    defaultOpen: {
      control: "boolean",
      description: "Control the initial state of the menu",
    },
    onOpenChange: {
      control: false,
      action: "onOpenChange",
      description: "Callback for when the menu is opened or closed",
      table: {
        category: "Events",
      },
    },
    onSelectionChange: {
      action: "onSelectionChange",
      control: false,
      description: "Callback for when the selection changes",
      table: {
        category: "Events",
      },
    },
  },
});

export const Default = meta.story({
  render: (args) => (
    <MultiSelectField {...args}>
      <Label>Select an item</Label>
      <Message>Choose an item from the list</Message>
      <Button variant="dropdown">
        Select Items
        <MaterialIcon icon="arrow_drop_down" style={{ marginLeft: "auto" }} />
      </Button>
      <Popover>
        <ListBox>
          <Item id="1">Item 1</Item>
          <Item id="2">Item 2</Item>
          <Item id="3">Item 3</Item>
        </ListBox>
      </Popover>
      <ErrorMessage>Something went wrong</ErrorMessage>
    </MultiSelectField>
  ),
});
