import preview from "#.storybook/preview";
import { TimeInput } from ".";
import { parseZonedDateTime, Time } from "@internationalized/date";
import { LoadingArgTypes, TextInputControls } from "@sb/helpers";

// Snippets print @internationalized/date values with toString(), which isn't
// valid JSX. Print them as the matching parse call instead.
const transformDateSource = (code: string) =>
  code
    .replace(
      /=\{(\d{4}-\d{2}-\d{2}T[^}[]+\[[^\]]+\])\}/g,
      '={parseZonedDateTime("$1")}'
    )
    .replace(/=\{(\d{4}-\d{2}-\d{2}T[\d:.]+)\}/g, '={parseDateTime("$1")}')
    .replace(/=\{(\d{4}-\d{2}-\d{2})\}/g, '={parseDate("$1")}')
    .replace(/=\{(\d{2}:\d{2}:\d{2}(?:\.\d+)?)\}/g, '={parseTime("$1")}');

// A fixed date, so visual tests stay the same from day to day.
const date = parseZonedDateTime("2025-06-11T10:30:00[America/Denver]");

// Preset values for the time props' select controls.
const timePresets = {
  "9:00 AM": new Time(9),
  "12:00 PM": new Time(12),
  "5:00 PM": new Time(17),
  "10:30 AM MDT": date,
};

const timeControl = {
  control: "select",
  options: Object.keys(timePresets),
  mapping: timePresets,
} as const;

// The component has no placeholder prop, so leave that control out.
const { placeholder: _placeholder, ...textInputControls } = TextInputControls;

const meta = preview.meta({
  title: "Inputs/Date & Time/TimeInput",
  component: TimeInput,
  parameters: {
    docs: {
      source: {
        transform: transformDateSource,
      },
    },
  },
  argTypes: {
    ...LoadingArgTypes,
    ...textInputControls,
    defaultValue: {
      ...timeControl,
      description:
        "The initial value of an uncontrolled time input. Accepts a value from `@internationalized/date` library",
    },
    onChange: {
      action: "onChange",
      description: "Called when the value changes",
      table: {
        category: "Events",
      },
    },
    value: {
      ...timeControl,
      description:
        "The value of the time input. Accepts a `Time` from `@internationalized/date` library",
    },
    size: {
      table: {
        defaultValue: { summary: '"medium"' },
      },
    },
    granularity: {
      control: "select",
      options: ["hour", "minute", "second"],
      description: "The granularity of the time input",
      table: {
        defaultValue: { summary: '"minute"' },
      },
    },
    hideTimeZone: {
      description: "Hides the timezone",
    },
    shouldForceLeadingZeros: {
      control: "boolean",
      description:
        "Forces leading zeros on the time input. If this is not set it is determined by the user's locale",
    },
    maxValue: {
      ...timeControl,
      description:
        "The maximum value of the time input. Accepts a value from `@internationalized/date` library",
    },
    minValue: {
      ...timeControl,
      description:
        "The minimum value of the time input. Accepts a value from `@internationalized/date` library",
    },
    hourCycle: {
      control: "select",
      options: [12, 24],
      description: "Use a 12 or 24 hour cycle",
      table: {
        defaultValue: { summary: "the hour cycle of the user's locale" },
      },
    },
  },
});

export const Primary = meta.story({
  args: {
    defaultValue: date,
    label: "Time input",
    hideTimeZone: true,
  },
});

export const SecondGranularity = meta.story({
  args: {
    ...Primary.input.args,
    granularity: "second",
  },
});

export const HourCycle24 = meta.story({
  args: {
    ...Primary.input.args,
    label: "24-Hour Format",
    hourCycle: 24,
  },
});

export const WithError = meta.story({
  args: {
    ...Primary.input.args,
    label: "Start Time",
    isInvalid: true,
    error: "Please enter a valid time",
  },
});
