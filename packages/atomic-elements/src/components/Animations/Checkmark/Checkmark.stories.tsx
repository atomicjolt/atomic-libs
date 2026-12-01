import { Meta, StoryObj } from "@storybook/react-vite";
import { Checkmark } from ".";
import { RenderStylePropsArgTypes } from "@sb/helpers";
import { animation } from "@styles/theme/component";

export default {
  title: "Feedback/Animations/Checkmark",
  component: Checkmark,
  parameters: {
    layout: "centered",
    cssprops: { animation },
  },
  argTypes: {
    ...RenderStylePropsArgTypes,
  },
} as Meta<typeof Checkmark>;

type Story = StoryObj<typeof Checkmark>;

export const Primary: Story = {
  args: {},
};
