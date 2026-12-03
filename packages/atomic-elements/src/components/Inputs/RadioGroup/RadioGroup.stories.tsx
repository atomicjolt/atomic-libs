import preview from "#.storybook/preview";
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
        "Sets `aria-orientation` (and, in right-to-left locales, which way the left and right arrow keys move). It doesn't change the visual layout: the radios always stack vertically.",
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
