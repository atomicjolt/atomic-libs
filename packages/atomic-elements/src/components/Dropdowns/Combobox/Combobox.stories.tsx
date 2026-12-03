import preview from "#.storybook/preview";
import React from "react";
import { InputControls, TextInputControls, LoadingArgTypes } from "@sb/helpers";
import { ComboBox } from ".";
import { Item } from "../../Collection";
import { dropdown, input, listbox } from "@styles/theme/component";

const meta = preview.meta({
  title: "Inputs/Selection/ComboBox",
  component: ComboBox,
  parameters: {
    layout: "centered",
    cssprops: { dropdown, input, listbox },
  },
  // Each story renders its own children.
  args: {
    children: undefined,
  },
  argTypes: {
    // Not TextInputControls: ComboBox has no defaultValue (it uses
    // defaultInputValue / defaultSelectedKey).
    ...InputControls,
    autoFocus: TextInputControls.autoFocus,
    ...LoadingArgTypes,
    children: { control: false },
    allowsCustomValue: {
      control: "boolean",
      description:
        "Whether the ComboBox allows the user to enter a custom value. If true, the ComboBox will allow the user to enter a value that is not in the list of options. If false, the ComboBox will only allow the user to select from the list of options.",
    },
    defaultInputValue: {
      control: "text",
      description:
        "The default value of the input field for an uncontrolled combobox",
    },
    inputValue: {
      control: "text",
      description: "The value of the input field for a controlled combobox.",
    },
    defaultSelectedKey: {
      control: "select",
      options: ["1", "2", "3"],
      description: "Key of the selected item for an uncontrolled component.",
    },
    selectedKey: {
      control: "select",
      options: ["1", "2", "3"],
      description: "Key of the selected item for a controlled component.",
    },
    disabledKeys: {
      control: "multi-select",
      options: ["1", "2", "3"],
      description: "Array of the disabled keys.",
    },
    menuTrigger: {
      control: "select",
      options: ["manual", "input", "focus"],
      description:
        "Controls when the dropdown menu is shown. `manual` will only show the dropdown when the user clicks the button. `input` will show the dropdown when the input is focused & the user enters input. `focus` will show the dropdown when the input is focused",
    },
    icon: {
      table: { defaultValue: { summary: '"search"' } },
    },
    variant: {
      control: "select",
      options: ["default", "floating"],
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
  },
});

export const Primary = meta.story({
  args: {
    label: "Combobox label",
    menuTrigger: "focus",
  },
  render: (args) => (
    <ComboBox {...args}>
      <Item key="1" id="1">
        Option 1
      </Item>
      <Item key="2" id="2">
        Option 2
      </Item>
      <Item key="3" id="3">
        Option 3
      </Item>
    </ComboBox>
  ),
});

export const Floating = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "floating",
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

export const PrefixIcon = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    prefixIcon: "search",
    icon: "arrow_drop_down",
    size: "large",
  },
});

export const ScrollingDropdown = meta.story({
  args: {
    ...Primary.input.args,
  },
  render: (args) => (
    <ComboBox {...args}>
      <Item key="1" id="1">
        Option 1
      </Item>
      <Item key="2" id="2">
        Option 2
      </Item>
      <Item key="3" id="3">
        Option 3
      </Item>
      <Item key="4" id="4">
        Option 4
      </Item>
      <Item key="5" id="5">
        Option 5
      </Item>
      <Item key="6" id="6">
        Option 6
      </Item>
      <Item key="7" id="7">
        Option 7
      </Item>
      <Item key="8" id="8">
        Option 8
      </Item>
      <Item key="9" id="9">
        Option 9
      </Item>
      <Item key="10" id="10">
        Option 10
      </Item>
      <Item key="11" id="11">
        Option 11
      </Item>
      <Item key="12" id="12">
        Option 12
      </Item>
      <Item key="13" id="13">
        Option 13
      </Item>
      <Item key="14" id="14">
        Option 14
      </Item>
      <Item key="15" id="15">
        Option 15
      </Item>
      <Item key="16" id="16">
        Option 16
      </Item>
      <Item key="17" id="17">
        Option 17
      </Item>
      <Item key="18" id="18">
        Option 18
      </Item>
      <Item key="19" id="19">
        Option 19
      </Item>
      <Item key="20" id="20">
        Option 20
      </Item>
    </ComboBox>
  ),
});

const engineeringMajors = [
  { id: 1, name: "Aerospace" },
  { id: 2, name: "Mechanical" },
  { id: 3, name: "Civil" },
];

export const DynamicCollection = meta.story({
  args: {
    label: "Pick an engineering major",
    menuTrigger: "focus",
    items: engineeringMajors,
  },
  render: (args) => (
    <ComboBox {...args}>
      {(item) => <Item>{(item as { name: string }).name}</Item>}
    </ComboBox>
  ),
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: `
const options = [
  { id: 1, name: "Aerospace" },
  { id: 2, name: "Mechanical" },
  { id: 3, name: "Civil" },
];

<ComboBox label="Pick an engineering major" menuTrigger="focus" items={options}>
  {(item) => <Item>{item.name}</Item>}
</ComboBox>
        `,
      },
    },
  },
});

export const AllowsCustomValue = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    allowsCustomValue: true,
    message: "Pick an option or type your own",
  },
});

export const Invalid = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please select an option",
  },
});
