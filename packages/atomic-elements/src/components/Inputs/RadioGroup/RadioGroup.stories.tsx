import preview from "#.storybook/preview";
import { expect } from "storybook/test";
import {
  FieldStateControls,
  RenderPropsArgTypes,
  LoadingArgTypes,
} from "@sb/helpers";
import { radio } from "@styles/theme/component";
import { Radio, RadioGroup } from ".";

const meta = preview.meta({
  title: "Inputs/Selection/RadioGroup",
  parameters: {
    layout: "centered",
    cssprops: { radio },
  },
  component: RadioGroup,
  subcomponents: { Radio },
  argTypes: {
    ...FieldStateControls,
    ...LoadingArgTypes,
    ...RenderPropsArgTypes,
    label: {
      control: "text",
      table: {
        category: "Helper Text",
      },
    },
    error: {
      control: "text",
      table: {
        category: "Helper Text",
      },
    },
    message: {
      control: "text",
      table: {
        category: "Helper Text",
      },
    },
    children: {
      ...RenderPropsArgTypes.children,
      description: "The `Radio` options in the group",
    },
    isReadOnly: {
      table: {
        category: "State",
      },
    },
    value: {
      description: "The value of the selected radio in a controlled component",
      control: "select",
      options: ["opt1", "opt2", "opt3"],
    },
    defaultValue: {
      description:
        "The value of the selected radio in an uncontrolled component",
      control: "select",
      options: ["opt1", "opt2", "opt3"],
    },
    orientation: {
      control: "select",
      options: ["vertical", "horizontal"],
      description:
        "Lays the radios out in a column (`vertical`) or in a row that wraps when it runs out of room (`horizontal`). Also sets `aria-orientation`, and in right-to-left locales which way the left and right arrow keys move.",
      table: {
        defaultValue: { summary: '"vertical"' },
      },
    },
    onChange: {
      action: "onChange",
      description: "Called with the selected radio's value when it changes",
      table: {
        category: "Events",
      },
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      <Radio key="1" value="opt1">
        Option 1
      </Radio>
      <Radio key="2" value="opt2">
        Option 2
      </Radio>
      <Radio key="3" value="opt3">
        Option 3
      </Radio>
    </RadioGroup>
  ),
  args: {
    label: "Radio Group Label",
  },
});

export const WithDisabledOptions = meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      <Radio key="1" value="opt1">
        Option 1
      </Radio>
      <Radio key="2" value="opt2" isDisabled>
        Option 2
      </Radio>
      <Radio key="3" value="opt3">
        Option 3
      </Radio>
    </RadioGroup>
  ),
  args: {
    label: "Radio Group Label",
  },
});

export const WithDefaultValue = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: "opt2",
  },
});

export const WithError = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please choose an option",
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

export const Horizontal = meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="online">Online upload</Radio>
      <Radio value="paper">On paper</Radio>
      <Radio value="none">No submission</Radio>
    </RadioGroup>
  ),
  args: {
    label: "Submission type",
    message: "How students hand in this assignment",
    orientation: "horizontal",
    defaultValue: "online",
  },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("radiogroup", { name: /Submission type/ });
    await expect(group).toHaveAttribute("aria-orientation", "horizontal");

    // The radios sit side by side, in one row.
    const tops = ["Online upload", "On paper", "No submission"].map(
      (text) => canvas.getByText(text).getBoundingClientRect().top
    );
    await expect(new Set(tops).size).toBe(1);

    await userEvent.click(canvas.getByText("On paper"));
    await expect(canvas.getByRole("radio", { name: "On paper" })).toBeChecked();
  },
});

export const HorizontalLoading = meta.story({
  ...Horizontal.input,
  args: {
    ...Horizontal.input.args,
    isLoading: true,
    loadingLabel: "Loading submission types",
  },
  play: undefined,
});
