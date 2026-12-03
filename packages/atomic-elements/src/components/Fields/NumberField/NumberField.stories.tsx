import preview from "#.storybook/preview";
import React from "react";
import { NumberField } from ".";
import { Label } from "../Atoms/Label";
import { Message } from "../Atoms/Message";
import { Input } from "../Atoms/Input";
import { ErrorMessage } from "../Atoms/ErrorMessage";
import { Group } from "../../Layout/Group";
import { FieldStateControls, LoadingArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Fields/NumberField",
  component: NumberField,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    ...FieldStateControls,
    ...LoadingArgTypes,
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
    onChange: {
      action: "onChange",
      description: "Handler called when the numeric value changes",
      table: { category: "Events" },
    },
    step: {
      control: "number",
      description: "Amount to increment or decrement by",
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
    value: {
      control: "number",
      description: "Value of the input when controlled",
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <NumberField {...args}>
      <Label>Label</Label>
      <Message>Message</Message>
      <Group isMerged>
        <NumberField.DecrementButton icon="remove" />
        <Input />
        <NumberField.IncrementButton icon="add" />
      </Group>
      <ErrorMessage>Error Message</ErrorMessage>
    </NumberField>
  ),
  args: {
    size: "large",
  },
});

export const WithBounds = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    minValue: 0,
    maxValue: 10,
  },
});

export const FormatAsCurrency = meta.story({
  ...Primary.input,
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
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: 0.5,
    formatOptions: {
      style: "percent",
    },
  },
});

export const FormatAsUnit = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: 10,
    formatOptions: {
      style: "unit",
      unit: "mile-per-hour",
    },
  },
});
