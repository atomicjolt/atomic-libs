import preview from "#.storybook/preview";
import React from "react";
import { InputControls, LoadingArgTypes } from "@sb/helpers";
import { MultiSelect } from ".";
import { Item } from "../../Collection";
import { dropdown, listbox } from "@styles/theme/component";

const meta = preview.meta({
  title: "Inputs/Selection/MultiSelect",
  component: MultiSelect,
  subcomponents: { Item },
  parameters: {
    layout: "centered",
    cssprops: { dropdown, listbox },
  },
  // Each story renders its own children.
  args: {
    children: undefined,
  },
  argTypes: {
    ...InputControls,
    ...LoadingArgTypes,
    placeholder: {
      ...InputControls.placeholder,
      table: {
        ...InputControls.placeholder.table,
        defaultValue: { summary: '"Select an option"' },
      },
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
    selectedKeys: {
      control: "multi-select",
      description:
        "Control the value of the selected keys in a controlled component",
      options: ["val1", "val2", "val3"],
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
  args: {
    label: "Multiselect Label",
  },
  render: (args) => (
    <MultiSelect {...args}>
      <Item id="val1">Option 1</Item>
      <Item id="val2">Option 2</Item>
      <Item id="val3">Option 3</Item>
    </MultiSelect>
  ),
});

export const Floating = meta.story({
  ...Default.input,
  args: {
    ...Default.input.args,
    variant: "floating",
  },
});

export const Loading = meta.story({
  ...Default.input,
  args: {
    ...Default.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});
