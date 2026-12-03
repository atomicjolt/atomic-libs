import preview from "#.storybook/preview";
import { NumberInput } from ".";
import { TextInputControls, LoadingArgTypes } from "@sb/helpers";
import { input } from "@styles/theme/component";
import { fn } from "storybook/test";

const meta = preview.meta({
  title: "Inputs/Text/NumberInput",
  component: NumberInput,
  parameters: {
    layout: "centered",
    cssprops: { input },
  },
  argTypes: {
    ...TextInputControls,
    ...LoadingArgTypes,
    variant: {
      options: ["default", "floating"],
      description: "Variant of the input",
      table: {
        defaultValue: { summary: '"default"' },
      },
    },
    size: {
      table: {
        defaultValue: { summary: '"medium"' },
      },
    },
    formatOptions: {
      control: "object",
      description: "Options for formatting the number",
    },
    minValue: {
      control: "number",
      description: "Minimum value allowed",
    },
    maxValue: {
      control: "number",
      description: "Maximum value allowed",
    },
    defaultValue: {
      control: "number",
      description: "Initial value of the input when uncontrolled",
    },
    step: {
      control: "number",
      description:
        "Amount the value changes by when using the increment and decrement buttons or arrow keys",
    },
    onChange: {
      description: "Called with the new number when the value changes",
      table: {
        category: "Events",
      },
    },
  },
});

export const Primary = meta.story({
  args: {
    onChange: fn(),
    label: "Number input",
  },
});

export const WithBounds = meta.story({
  args: {
    ...Primary.input.args,
    minValue: 0,
    maxValue: 100,
  },
});

export const FormatAsCurrency = meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "currency",
      currency: "USD",
    },
  },
});

export const FormatAsPercent = meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent",
    },
  },
});

export const FormatAsUnit = meta.story({
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour",
    },
  },
});

export const Floating = meta.story({
  args: {
    ...Primary.input.args,
    variant: "floating",
  },
});

export const WithError = meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please enter a valid number",
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});
