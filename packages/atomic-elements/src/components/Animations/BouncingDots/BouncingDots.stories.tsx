import preview from "#.storybook/preview";
import { BouncingDots } from ".";
import { RenderStylePropsArgTypes, AriaLabelArgTypes } from "@sb/helpers";
import { animation } from "@styles/theme/component";

const meta = preview.meta({
  title: "Feedback/Animations/BouncingDots",
  component: BouncingDots,
  parameters: {
    layout: "centered",
    cssprops: { animation },
  },
  argTypes: {
    ...RenderStylePropsArgTypes,
    ...AriaLabelArgTypes,
  },
});

export const Primary = meta.story({
  args: {},
});
