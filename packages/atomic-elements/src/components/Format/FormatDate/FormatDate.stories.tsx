import preview from "#.storybook/preview";
import { StoryObj } from "@storybook/react-vite";
import { FormatDate } from ".";

const meta = preview.meta({
  title: "Formatting/FormatDate",
  component: FormatDate,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ fontSize: "2rem", fontFamily: "Arial, sans-serif" }}>
        <Story />
      </div>
    ),
  ],
  // The date control gives a timestamp; turn it back into a Date.
  render: ({ value, ...args }) => (
    <FormatDate {...args} value={value == null ? value : new Date(value)} />
  ),
  argTypes: {
    value: {
      control: "date",
    },
    fallback: {
      control: "text",
    },
    calendar: {
      control: "text",
    },
    dateStyle: {
      control: "select",
      options: ["full", "long", "medium", "short"],
    },
    timeStyle: {
      control: "select",
      options: ["full", "long", "medium", "short"],
    },
    timeZone: {
      control: "text",
    },
    hour12: {
      control: "boolean",
    },
    weekday: {
      control: "select",
      options: ["long", "short"],
    },
    era: {
      control: "select",
      options: ["long", "short"],
    },
    year: {
      control: "select",
      options: ["numeric", "2-digit"],
    },
    month: {
      control: "select",
      options: ["numeric", "2-digit", "long", "short"],
    },
    day: {
      control: "select",
      options: ["numeric", "2-digit"],
    },
    hour: {
      control: "select",
      options: ["numeric", "2-digit"],
    },
    minute: {
      control: "select",
      options: ["numeric", "2-digit"],
    },
    second: {
      control: "select",
      options: ["numeric", "2-digit"],
    },
    fractionalSecondDigits: {
      control: "number",
    },
    timeZoneName: {
      control: "select",
      options: ["long", "short"],
    },
    formatMatcher: {
      control: "select",
      options: ["best fit", "lookup"],
    },
    hourCycle: {
      control: "select",
      options: ["h11", "h12", "h23", "h24"],
    },
    localeMatcher: {
      control: "select",
      options: ["lookup", "best fit"],
    },
    numberingSystem: {
      control: "text",
    },
    dayPeriod: {
      control: "select",
      options: ["long", "short"],
    },
  },
});

type Story = StoryObj<typeof FormatDate>;

export const Primary = meta.story({
  args: {
    // A fixed date and time zone, so visual tests stay the same from day to day.
    value: new Date("2025-06-11T16:30:00Z"),
    timeZone: "America/Denver",
    dateStyle: "long",
    timeStyle: "long",
  },
});
