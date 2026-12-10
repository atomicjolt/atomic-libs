import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import { Menu } from ".";
import { MenuTrigger } from "./MenuTrigger";
import { Button } from "../../Buttons/Button";
import { IconButton } from "../../Buttons/IconButton";
import { MaterialIcon } from "../../Icons/MaterialIcon";
import { Popover } from "../../Overlays/Popover";
import { OverlayTriggerArgTypes } from "@sb/helpers";
import { Item } from "@components/Collection";

const meta = preview.meta({
  title: "Actions/Menus/MenuTrigger",
  component: MenuTrigger,
  parameters: {
    layout: "centered",
  },
  // Each story renders its own children.
  args: {
    onOpenChange: fn(),
    children: undefined,
  },
  argTypes: {
    ...OverlayTriggerArgTypes,
    children: {
      control: false,
      description:
        "The trigger element followed by a Popover containing a Menu",
    },
    trigger: {
      control: "select",
      options: ["press", "longPress"],
      description: "The trigger type for opening the menu.",
      table: { defaultValue: { summary: '"press"' } },
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <MenuTrigger {...args}>
      <Button key="button">
        Open Me
        <MaterialIcon icon="arrow_drop_down" />
      </Button>
      <Popover placement="bottom left" key="popover">
        <Menu>
          <Item onAction={() => alert("Item 1")}>Item 1</Item>
          <Item onAction={() => alert("Item 2")}>Item 2</Item>
          <Item onAction={() => alert("Item 3")}>Item 3</Item>
        </Menu>
      </Popover>
    </MenuTrigger>
  ),
});

export const IconButtonTrigger = meta.story({
  render: (args) => (
    <MenuTrigger {...args}>
      <IconButton key="button" icon="arrow_drop_down" aria-label="Open menu" />
      <Popover placement="bottom left" key="popover">
        <Menu>
          <Item onAction={() => alert("Item 1")}>Item 1</Item>
          <Item onAction={() => alert("Item 2")}>Item 2</Item>
          <Item onAction={() => alert("Item 3")}>Item 3</Item>
        </Menu>
      </Popover>
    </MenuTrigger>
  ),
});
