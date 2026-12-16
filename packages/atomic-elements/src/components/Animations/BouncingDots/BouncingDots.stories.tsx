import preview from "#.storybook/preview";
import { BouncingDots } from ".";

import { animation } from "@styles/theme/component";

const meta = preview.meta({
  title: "Feedback/Animations/BouncingDots",
  component: BouncingDots,
  parameters: {
    layout: "centered",
    cssprops: { animation },
  },
  argTypes: {},
});

export const Primary = meta.story({
  args: {},
});
