import preview from "#.storybook/preview";
import { StoryObj } from "@storybook/react-vite";
import { FormatDuration } from ".";

const meta = preview.meta({
  title: "Formatting/FormatDuration",
  component: FormatDuration,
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
  argTypes: {
    value: {
      control: "number",
    },
    minUnit: {
      control: "select",
      options: ["second", "minute", "hour", "day", "week", "month", "year"],
    },
    maxUnit: {
      control: "select",
      options: ["second", "minute", "hour", "day", "week", "month", "year"],
    },
    fallback: {
      control: "text",
    },
    style: {
      control: "select",
      options: ["long", "short", "narrow"],
      table: { defaultValue: { summary: '"long"' } },
    },
  },
});

type Story = StoryObj<typeof FormatDuration>;

export const Primary = meta.story({
  args: {
    value: 3892,
  },
});

export const NoDuration = meta.story({
  args: {
    value: null,
    fallback: "No duration",
  },
});

export const CustomizeRender = meta.story({
  args: {
    ...Primary.input.args,
    children: (value) => <strong>Duration: {value}</strong>,
  },
  parameters: {
    docs: {
      source: {
        code: `
<FormatDuration value={3892}>
  {(value) => <strong>Duration: {value}</strong>}
</FormatDuration>
`,
      },
    },
  },
});
