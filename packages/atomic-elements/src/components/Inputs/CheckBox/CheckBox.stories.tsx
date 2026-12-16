import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import { checkbox } from "@styles/theme/component";
import { CheckBox } from ".";

const meta = preview.meta({
  title: "Inputs/Selection/CheckBox",
  component: CheckBox,
  args: {
    onFocus: fn(),
    onBlur: fn(),
    onFocusChange: fn(),
  },
  parameters: {
    layout: "centered",
    cssprops: { checkbox },
  },
  argTypes: {
    children: {
      control: "text",
      description: "Label rendered next to the checkbox",
    },
    error: {
      control: "text",
      description: "Error message, shown when the checkbox is invalid.",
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
    isReadOnly: {
      table: {
        category: "State",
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
    isDisabled: {
      table: {
        defaultValue: { summary: "false" },
      },
    },
    defaultSelected: {
      type: "boolean",
      description:
        "Default selected state of the checkbox in an uncontrolled component.",
    },
    isSelected: {
      type: "boolean",
      description: "Selected state of the checkbox in a controlled component.",
    },
    isIndeterminate: {
      type: "boolean",
      description:
        "Indeterminate state of the checkbox. When true, the checkbox will always be displayed in an indeterminate state, regardless of the selected state.",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    onChange: {
      action: "onChange",
      description:
        "Callback function that is called when the checkbox value changes.",
      table: {
        category: "Events",
      },
    },
  },
});

export const Primary = meta.story({
  args: {
    children: "Checkbox Label",
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});

export const Indeterminate = meta.story({
  args: {
    ...Primary.input.args,
    isIndeterminate: true,
  },
});

export const WithError = meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "You must accept the terms",
  },
});
