import preview from "#.storybook/preview";
import { Checkmark } from ".";
import { RenderStylePropsArgTypes } from "@sb/helpers";
import { animation } from "@styles/theme/component";

const meta = preview.meta({
  title: "Feedback/Animations/Checkmark",
  component: Checkmark,
  parameters: {
    layout: "centered",
    cssprops: { animation },
  },
  argTypes: {
    ...RenderStylePropsArgTypes,
  },
});

export const Primary = meta.story({
  args: {},
});
