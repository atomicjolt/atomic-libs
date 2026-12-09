import preview from "#.storybook/preview";
import { parseDate, parseZonedDateTime } from "@internationalized/date";
import { DateField } from ".";
import { Label } from "../Atoms/Label";
import { Message } from "../Atoms/Message";
import { ErrorMessage } from "../Atoms/ErrorMessage";
import { ComboInput } from "../ComboInput";
import { FieldStateControls } from "@sb/helpers";

// The generated snippet can't show the segments' render function, and prints
// date values as raw strings. Patch both so the snippet is copyable. Each
// story lists the source of its date props in `parameters.dateSource`.
const SEGMENTS_SOURCE = [
  "<DateField.Segments>",
  "  {(_, index) => <DateField.Segment key={index} index={index} />}",
  "</DateField.Segments>",
];

function transformSource(
  code: string,
  context: { parameters: { dateSource?: Record<string, string> } }
) {
  const dateSource = context.parameters.dateSource ?? {};
  return code
    .replace(
      /^([ \t]*)<DateField\.?Segments(?:\s[^>]*)?(?:\/>|>[\s\S]*?<\/DateField\.?Segments>)/gm,
      (_match, indent: string) =>
        SEGMENTS_SOURCE.map((line) => indent + line).join("\n")
    )
    .replace(
      /(defaultValue|minValue|maxValue)=\{[^}]*\}/g,
      (match, prop: string) =>
        dateSource[prop] ? `${prop}={${dateSource[prop]}}` : match
    );
}

const meta = preview.meta({
  title: "Fields/DateField",
  component: DateField,
  parameters: {
    layout: "centered",
    docs: {
      source: { transform: transformSource },
    },
    dateSource: {
      defaultValue: 'parseZonedDateTime("2025-06-11T10:30:00[America/Denver]")',
    },
  },
  argTypes: {
    ...FieldStateControls,
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
    value: {
      control: false,
      description:
        "The value of the date field. Accepts a value from `@internationalized/date` library",
    },
    defaultValue: {
      control: false,
      description:
        "The default value of the date field. Accepts a value from `@internationalized/date` library",
    },
    granularity: {
      control: "select",
      options: ["day", "hour", "minute", "second"],
      description: "The granularity of the date field",
    },
    hideTimeZone: {
      control: "boolean",
      description: "Hides the timezone",
    },
    shouldForceLeadingZeros: {
      control: "boolean",
      description:
        "Forces leading zeros on the date field. If this is not set it is determined by the user's locale",
    },
    maxValue: {
      control: false,
      description:
        "The maximum value of the date field. Accepts a value from `@internationalized/date` library",
    },
    minValue: {
      control: false,
      description:
        "The minimum value of the date field. Accepts a value from `@internationalized/date` library",
    },
    hourCycle: {
      control: "select",
      options: [12, 24],
      description: "Use a 12 or 24 hour cycle",
    },
    isDateUnavailable: {
      control: false,
      description:
        "A function that is called for every date. If it returns true, the date is disabled",
    },
    onChange: {
      action: "onChange",
      description: "Handler that is called when the date value changes",
      table: {
        category: "Events",
      },
    },
  },
});

// A fixed date, so visual tests stay the same from day to day.
const date = parseZonedDateTime("2025-06-11T10:30:00[America/Denver]");
const day = parseDate("2025-06-11");

export const Primary = meta.story({
  render: (args) => (
    <DateField {...args}>
      <Label>Date</Label>
      <Message>Select a date</Message>
      <ComboInput padding="both">
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
      <ErrorMessage>Please enter a valid date</ErrorMessage>
    </DateField>
  ),
  args: {
    defaultValue: date,
    granularity: "day",
    hideTimeZone: true,
  },
});

export const HourGranularity = meta.story({
  render: (args) => (
    <DateField {...args}>
      <Label>Meeting Date & Time</Label>
      <ComboInput padding="both">
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
    </DateField>
  ),
  args: {
    ...Primary.input.args,
    granularity: "hour",
  },
});

export const MinuteGranularity = meta.story({
  render: (args) => (
    <DateField {...args}>
      <Label>Appointment Time</Label>
      <ComboInput padding="both">
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
    </DateField>
  ),
  args: {
    ...Primary.input.args,
    granularity: "minute",
  },
});

export const WithError = meta.story({
  render: (args) => (
    <DateField {...args}>
      <Label>Event Date</Label>
      <Message>Choose when your event will happen</Message>
      <ComboInput padding="both">
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
      <ErrorMessage>Please select a future date</ErrorMessage>
    </DateField>
  ),
  args: {
    ...Primary.input.args,
    isInvalid: true,
  },
});

export const Disabled = meta.story({
  render: (args) => (
    <DateField {...args}>
      <Label>System Date</Label>
      <ComboInput padding="both">
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
    </DateField>
  ),
  args: {
    ...Primary.input.args,
    isDisabled: true,
  },
});

export const Required = meta.story({
  render: (args) => (
    <DateField {...args}>
      <Label>Due Date</Label>
      <Message>This field is required</Message>
      <ComboInput padding="both">
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
    </DateField>
  ),
  args: {
    ...Primary.input.args,
    isRequired: true,
  },
});

export const MinAndMaxValue = meta.story({
  render: (args) => (
    <DateField {...args}>
      <Label>Start Date</Label>
      <Message>Pick a date in the next 30 days</Message>
      <ComboInput padding="both">
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
      <ErrorMessage>The date must be within the next 30 days</ErrorMessage>
    </DateField>
  ),
  args: {
    ...Primary.input.args,
    granularity: "day",
    minValue: day,
    maxValue: day.add({ days: 30 }),
    defaultValue: day.subtract({ days: 1 }),
  },
  parameters: {
    dateSource: {
      defaultValue: 'parseDate("2025-06-10")',
      minValue: 'parseDate("2025-06-11")',
      maxValue: 'parseDate("2025-07-11")',
    },
  },
});

export const ReadOnly = meta.story({
  render: (args) => (
    <DateField {...args}>
      <Label>Created On</Label>
      <ComboInput padding="both">
        <DateField.Segments>
          {(_, index) => <DateField.Segment key={index} index={index} />}
        </DateField.Segments>
      </ComboInput>
    </DateField>
  ),
  args: {
    ...Primary.input.args,
    isReadOnly: true,
  },
});
