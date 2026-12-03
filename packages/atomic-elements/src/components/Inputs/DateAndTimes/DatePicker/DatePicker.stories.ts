import preview from "#.storybook/preview";
import { DatePicker } from ".";
import {
  parseZonedDateTime,
  isWeekend,
  DateValue,
} from "@internationalized/date";
import { TextInputControls } from "@sb/helpers";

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

// Preset values for the date props' select controls.
const datePresets = {
  Default: date,
  "One week earlier": date.subtract({ weeks: 1 }),
  "One week later": date.add({ weeks: 1 }),
  "One month earlier": date.subtract({ months: 1 }),
  "One month later": date.add({ months: 1 }),
};

const dateControl = {
  control: "select",
  options: Object.keys(datePresets),
  mapping: datePresets,
} as const;

// The component has no placeholder prop, so leave that control out.
const { placeholder: _placeholder, ...textInputControls } = TextInputControls;

const meta = preview.meta({
  title: "Inputs/Date & Time/DatePicker",
  component: DatePicker,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        transform: transformDateSource,
      },
    },
  },
  argTypes: {
    ...textInputControls,
    defaultValue: {
      ...dateControl,
      description:
        "The initial value of an uncontrolled date picker. Accepts a value from `@internationalized/date` library",
    },
    onChange: {
      action: "onChange",
      description: "Called when the value changes",
      table: {
        category: "Events",
      },
    },
    calendarSize: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "The size of the calendar popup",
    },
    value: {
      ...dateControl,
      description:
        "The value of the date input. Accepts a value from `@internationalized/date` library",
    },
    size: {
      table: {
        defaultValue: { summary: '"medium"' },
      },
    },
    granularity: {
      control: "select",
      options: ["day", "hour", "minute", "second"],
      description: "The granularity of the date input",
      table: {
        defaultValue: {
          summary: '"day" for dates, "minute" for dates with times',
        },
      },
    },
    hideTimeZone: {
      description: "Hides the timezone",
    },
    shouldForceLeadingZeros: {
      control: "boolean",
      description:
        "Forces leading zeros on the date input. If this is not set it is determined by the user's locale",
    },
    maxValue: {
      ...dateControl,
      description:
        "The maximum value of the date input. Accepts a value from `@internationalized/date` library",
    },
    minValue: {
      ...dateControl,
      description:
        "The minimum value of the date input. Accepts a value from `@internationalized/date` library",
    },
    hourCycle: {
      control: "select",
      options: [12, 24],
      description: "Use a 12 or 24 hour cycle",
      table: {
        defaultValue: { summary: "the hour cycle of the user's locale" },
      },
    },
    isDateUnavailable: {
      control: false,
      description:
        "A function that is called for every date on the calendar. If it returns true, the date is disabled",
    },
  },
});

export const Primary = meta.story({
  args: {
    defaultValue: date,
    label: "Date picker",
    hideTimeZone: true,
  },
});

export const DayGranularity = meta.story({
  args: {
    ...Primary.input.args,
    label: "Birth Date",
    granularity: "day",
    message: "Select your date of birth",
  },
});

export const HourGranularity = meta.story({
  args: {
    ...Primary.input.args,
    label: "Meeting Date & Time",
    granularity: "hour",
    hideTimeZone: false,
    message: "Choose a date and hour",
  },
});

export const MinuteGranularity = meta.story({
  args: {
    ...Primary.input.args,
    label: "Appointment Time",
    granularity: "minute",
    hideTimeZone: false,
    message: "Select date and time to the minute",
  },
});

export const SecondGranularity = meta.story({
  args: {
    ...Primary.input.args,
    label: "Exact Timestamp",
    granularity: "second",
    hideTimeZone: false,
    message: "Precise time with seconds",
  },
});

export const WithError = meta.story({
  args: {
    ...Primary.input.args,
    label: "Event Date",
    isInvalid: true,
    error: "Please enter a valid date",
    message: "Choose when your event will happen",
  },
});

export const Disabled = meta.story({
  args: {
    ...Primary.input.args,
    label: "System Date",
    isDisabled: true,
    message: "This date cannot be changed",
  },
});

export const Required = meta.story({
  args: {
    ...Primary.input.args,
    label: "Due Date",
    isRequired: true,
    message: "This field is required",
  },
});

export const ReadOnly = meta.story({
  args: {
    ...Primary.input.args,
    label: "Created Date",
    isReadOnly: true,
    message: "This date is read-only",
  },
});

export const WithLeadingZeros = meta.story({
  args: {
    ...Primary.input.args,
    label: "Formatted Date",
    shouldForceLeadingZeros: true,
    message: "Date with leading zeros (01/05/2024)",
  },
});

export const HourCycle24 = meta.story({
  args: {
    ...Primary.input.args,
    label: "24-Hour Format",
    granularity: "minute",
    hourCycle: 24,
    hideTimeZone: false,
    message: "Time in 24-hour format",
  },
});

export const MinAndMaxValues = meta.story({
  args: {
    ...Primary.input.args,
    label: "Delivery Date",
    granularity: "day",
    minValue: date,
    maxValue: date.add({ weeks: 2 }),
    message: "Choose a date in the next two weeks",
  },
});

const isWeekendInUS = (value: DateValue) => isWeekend(value, "en-US");

export const UnavailableDates = meta.story({
  args: {
    ...Primary.input.args,
    label: "Meeting Date",
    granularity: "day",
    isDateUnavailable: isWeekendInUS,
    message: "Weekends can't be selected",
  },
  parameters: {
    docs: {
      source: {
        code: `
import { isWeekend, parseZonedDateTime } from "@internationalized/date";

<DatePicker
  label="Meeting Date"
  message="Weekends can't be selected"
  defaultValue={parseZonedDateTime("2025-06-11T10:30:00[America/Denver]")}
  granularity="day"
  hideTimeZone
  isDateUnavailable={(date) => isWeekend(date, "en-US")}
/>
        `,
      },
    },
  },
});
