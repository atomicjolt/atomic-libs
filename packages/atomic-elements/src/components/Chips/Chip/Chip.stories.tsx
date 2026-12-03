import preview from "#.storybook/preview";
import { Chip } from ".";
import { fn } from "storybook/test";
import { PressableArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Content/Chips/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    children: {
      type: "string",
    },
    variant: {
      control: "select",
      options: ["default", "warning", "success", "danger"],
    },
    onRemove: {
      description: "Function to call when the chip is removed",
      table: {
        category: "Events",
      },
    },
    onAction: {
      table: {
        disable: true,
      },
    },
  },
});

export const Primary = meta.story({
  args: {
    children: "Chip",
  },
});

export const Removable = meta.story({
  args: {
    ...Primary.input.args,
    onRemove: fn(),
  },
});

export const Warning = meta.story({
  args: {
    ...Primary.input.args,
    variant: "warning",
  },
});

export const Success = meta.story({
  args: {
    ...Primary.input.args,
    variant: "success",
  },
});

export const Danger = meta.story({
  args: {
    ...Primary.input.args,
    variant: "danger",
  },
});

export const Disabled = meta.story({
  args: {
    ...Removable.input.args,
    isDisabled: true,
  },
});

export const Pressable = meta.story({
  args: {
    ...Primary.input.args,
    onPress: fn(),
  },
  argTypes: {
    ...PressableArgTypes,
  },
});
