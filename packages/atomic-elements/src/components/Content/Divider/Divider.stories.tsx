import preview from "#.storybook/preview";
import { StoryObj } from "@storybook/react-vite";
import { Divider } from ".";
import { divider } from "@styles/theme/component";

const meta = preview.meta({
  title: "Layout/Divider",
  component: Divider,
  parameters: {
    cssprops: { divider },
  },
  argTypes: {
    spacing: {
      control: "number",
    },
    as: {
      control: false,
    },
  },
  decorators: [
    (Story, { args }) => (
      <div
        style={{ display: args.orientation === "vertical" ? "flex" : "block" }}
      >
        <p>Here is some content</p>
        <Story />
        <p>Here is some below content</p>
      </div>
    ),
  ],
});

type Story = StoryObj<typeof Divider>;

export const Default = meta.story({
  args: {},
});

export const Vertical = meta.story({
  args: {
    orientation: "vertical",
  },
});
