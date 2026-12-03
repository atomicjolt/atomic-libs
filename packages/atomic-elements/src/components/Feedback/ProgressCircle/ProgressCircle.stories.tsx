import preview from "#.storybook/preview";
import { ProgressCircle } from ".";
import { AriaLabelArgTypes, RenderStylePropsArgTypes } from "@sb/helpers";
import { progressCircle } from "@styles/theme/component";

const meta = preview.meta({
  title: "Feedback/Loading/ProgressCircle",
  component: ProgressCircle,
  parameters: {
    layout: "centered",
    cssprops: { progressCircle },
  },
  argTypes: {
    ...AriaLabelArgTypes,
    ...RenderStylePropsArgTypes,
    value: {
      control: "number",
      description:
        "The value of the progress circle. Must be between maxValue and minValue.",
      table: { defaultValue: { summary: "0" } },
    },
    maxValue: {
      control: "number",
      description: "The maximum value of the progress circle.",
      table: { defaultValue: { summary: "100" } },
    },
    minValue: {
      control: "number",
      description: "The minimum value of the progress circle.",
      table: { defaultValue: { summary: "0" } },
    },
    isIndeterminate: {
      control: "boolean",
      description: "Whether the progress circle is indeterminate.",
    },
    $trackColor: {
      control: "color",
    },
    $indicatorColor: {
      control: "color",
    },
    $bg: {
      control: "color",
    },
    showValueLabel: {
      control: "boolean",
      description: "Whether to show the value label.",
    },
    valueLabel: {
      control: "text",
      description: "Custom value label to display in the center of the circle.",
    },
    formatOptions: {
      control: "object",
      description: "Options to format the value label.",
    },
  },
});

export const Primary = meta.story({
  args: {
    "aria-label": "Upload progress",
    value: 35,
    $size: "100",
  },
});

export const ValueLabel = meta.story({
  args: {
    ...Primary.input.args,
    $trackWidth: "5",
    showValueLabel: true,
  },
});

export const ValueLabelFormatOptions = meta.story({
  args: {
    ...Primary.input.args,
    $trackWidth: "5",
    showValueLabel: true,
    formatOptions: {
      style: "currency",
      currency: "JPY",
    },
  },
});

export const Indeterminate = meta.story({
  args: {
    "aria-label": "Loading",
    isIndeterminate: true,
    $trackColor: "transparent",
    $linecap: "round",
    $size: "100",
    $trackWidth: "5",
  },
});

export const CustomRange = meta.story({
  args: {
    "aria-label": "Progress",
    value: 50,
    minValue: 20,
    maxValue: 80,
    $trackWidth: "5",
    $size: "100",
    showValueLabel: true,
  },
});
