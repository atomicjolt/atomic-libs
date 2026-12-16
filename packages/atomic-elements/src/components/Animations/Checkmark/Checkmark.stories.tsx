import preview from "#.storybook/preview";
import { Checkmark } from ".";

import { animation } from "@styles/theme/component";

const meta = preview.meta({
  title: "Feedback/Animations/Checkmark",
  component: Checkmark,
  parameters: {
    layout: "centered",
    cssprops: { animation },
  },
  argTypes: {},
});

export const Primary = meta.story({
  args: {},
});
