import preview from "#.storybook/preview";
import { StoryObj } from "@storybook/react-vite";
import { FormatList } from ".";

const meta = preview.meta({
  title: "Formatting/FormatList",
  component: FormatList,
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
      control: "object",
    },
    type: {
      control: "select",
      options: ["conjunction", "disjunction", "unit"],
    },
    localeMatcher: {
      control: "select",
      options: ["lookup", "best fit"],
    },
    style: {
      control: "select",
      options: ["long", "short", "narrow"],
    },
    fallback: {
      control: "text",
    },
  },
});

type Story = StoryObj<typeof FormatList>;

export const Primary = meta.story({
  args: {
    value: ["Motorcycle", "Bus", "Car"],
    type: "conjunction",
  },
});

export const Fallback = meta.story({
  args: {
    value: null,
    fallback: "No items",
  },
});
