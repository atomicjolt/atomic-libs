import preview from "#.storybook/preview";
import { Label } from ".";

const meta = preview.meta({
  title: "Fields/Parts/Label",
  component: Label,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    as: { control: false },
  },
});

export const Primary = meta.story({
  args: {
    children: "Label",
  },
});
