import preview from "#.storybook/preview";
import { ErrorMessage } from ".";

const meta = preview.meta({
  title: "Fields/Parts/ErrorMessage",
  component: ErrorMessage,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    as: { control: false },
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
  },
});

export const Primary = meta.story({
  args: {
    children: "Error Message",
    isInvalid: true,
  },
});
