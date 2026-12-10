import preview from "#.storybook/preview";
import { Select } from ".";

const meta = preview.meta({
  title: "Inputs/Selection/Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  // Each story renders its own children.
  args: {
    children: undefined,
  },
  argTypes: {
    value: {
      control: "select",
      options: ["value1", "value2", "value3"],
      description:
        "Value of the selected option (controlled). Passed to the native `<select>`.",
    },
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
    isDisabled: {
      table: {
        defaultValue: { summary: "false" },
      },
    },
    isRequired: {
      table: {
        defaultValue: { summary: "false" },
      },
    },
    isInvalid: {
      table: {
        defaultValue: { summary: "false" },
      },
    },
    id: {
      table: { defaultValue: { summary: "auto-generated" } },
    },
  },
});

export const Primary = meta.story({
  args: {
    label: "Select label",
  },
  render: (args) => (
    <Select {...args}>
      <option value="value1" key="1">
        Option 1
      </option>
      <option value="value2" key="2">
        Option 2
      </option>
      <option value="value3" key="3">
        Option 3
      </option>
    </Select>
  ),
});

export const Invalid = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please select an option",
  },
});
