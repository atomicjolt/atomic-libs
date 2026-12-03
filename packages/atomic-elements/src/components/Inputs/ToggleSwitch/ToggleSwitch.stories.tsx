import preview from "#.storybook/preview";
import { LoadingArgTypes } from "@sb/helpers";
import { ToggleSwitch } from ".";
import { toggle } from "@styles/theme/component";

const meta = preview.meta({
  title: "Inputs/Selection/ToggleSwitch",
  component: ToggleSwitch,
  parameters: {
    layout: "centered",
    cssprops: { toggle },
  },
  argTypes: {
    ...LoadingArgTypes,
    children: {
      control: "text",
      description: "Label rendered next to the switch",
    },
    onChange: {
      control: false,
      description:
        "Called with the new selected state when the switch is toggled",
      table: {
        category: "Events",
      },
    },
    defaultSelected: {
      control: "boolean",
      description:
        "Whether the switch is checked by default for an uncontrolled component",
    },
    isSelected: {
      control: "boolean",
      description: "Whether the switch is checked for a controlled component",
    },
  },
});

export const Primary = meta.story({
  args: {
    children: "Toggle switch",
  },
});

export const Selected = meta.story({
  args: {
    ...Primary.input.args,
    defaultSelected: true,
  },
});

export const Disabled = meta.story({
  args: {
    ...Primary.input.args,
    isDisabled: true,
  },
});

export const ChildrenOnRight = meta.story({
  args: {
    ...Primary.input.args,
    childrenPosition: "right",
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});
