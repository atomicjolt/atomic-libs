import preview from "#.storybook/preview";
import { InputControls, LoadingArgTypes } from "@sb/helpers";
import { CustomSelect } from ".";
import { Item, Section } from "../../Collection";
import { button, dropdown, listbox } from "@styles/theme/component";
import { MaterialIcon } from "@components/Icons/MaterialIcon";
import { Flex } from "@components/Layout/Flex";

const meta = preview.meta({
  title: "Inputs/Selection/CustomSelect",
  component: CustomSelect,
  subcomponents: { Item, Section },
  parameters: {
    layout: "centered",
    cssprops: { dropdown, listbox, button },
  },
  // Each story renders its own children.
  args: {
    children: undefined,
  },
  argTypes: {
    ...InputControls,
    ...LoadingArgTypes,
    variant: {
      control: "select",
      options: ["default", "floating", "ghost"],
      table: { defaultValue: { summary: '"default"' } },
    },
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
    maxHeight: {
      table: { defaultValue: { summary: "300" } },
    },
    dropdownPlacement: {
      table: { defaultValue: { summary: '"bottom start"' } },
    },
    placeholder: {
      ...InputControls.placeholder,
      table: {
        ...InputControls.placeholder.table,
        defaultValue: { summary: '"Select an option" (localized)' },
      },
    },
    selectedKey: {
      control: "select",
      description:
        "Control the value of the selected key in a controlled component",
      options: ["val1", "val2", "val3", null],
    },
    defaultSelectedKey: {
      control: false,
      description:
        "Control the value of the selected key in an uncontrolled component",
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

export const Primary = meta.story({
  args: {
    label: "Custom Select Label",
  },
  render: (args) => (
    <CustomSelect {...args}>
      <Item id="val1">Item 1</Item>
      <Item id="val2">Item 2</Item>
      <Item id="val3">Item 3</Item>
    </CustomSelect>
  ),
});

export const WithSections = meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <CustomSelect {...args}>
      <Item id="val1">Item 1</Item>
      <Item id="val2">Item 2</Item>
      <Item id="val3">Item 3</Item>
      <Section title="Section Title">
        <Item id="val4">Item 4</Item>
        <Item id="val5">Item 5</Item>
      </Section>
    </CustomSelect>
  ),
});

export const Floating = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
});

export const Ghost = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "ghost",
  },
});

export const Loading = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});

export const WithCustomContent = meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <CustomSelect {...args}>
      <Item id="1" textValue="Home">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="home" />
          Home
        </Flex>
      </Item>
      <Item id="2" textValue="Settings">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="settings" />
          Settings
        </Flex>
      </Item>
      <Item id="3" textValue="Profile">
        <Flex $gap="4px" $align="center">
          <MaterialIcon icon="account_circle" />
          Profile
        </Flex>
      </Item>
    </CustomSelect>
  ),
});
