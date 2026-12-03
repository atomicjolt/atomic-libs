import preview from "#.storybook/preview";
import { Message } from ".";

const meta = preview.meta({
  title: "Fields/Parts/Message",
  component: Message,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    as: { control: false },
    size: {
      table: { defaultValue: { summary: '"auto"' } },
    },
  },
});

export const Primary = meta.story({
  args: {
    children: "Message",
  },
});
