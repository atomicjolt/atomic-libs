import preview from "#.storybook/preview";
import { loader } from "@styles/theme/component";
import { AriaLabelArgTypes, RenderStylePropsArgTypes } from "@sb/helpers";
import { ThreeDotLoader } from ".";

const meta = preview.meta({
  title: "Feedback/Loading/ThreeDotLoader",
  component: ThreeDotLoader,
  parameters: {
    cssprops: { loader },
  },
  argTypes: {
    ...AriaLabelArgTypes,
    ...RenderStylePropsArgTypes,
    isLoading: {
      control: "boolean",
      table: { category: "State" },
    },
    message: {
      control: "text",
    },
  },
});

export const Primary = meta.story({
  args: {
    message: "Spinning up the engines...",
  },
});
