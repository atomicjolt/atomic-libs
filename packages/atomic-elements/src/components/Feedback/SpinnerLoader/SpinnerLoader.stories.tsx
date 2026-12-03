import preview from "#.storybook/preview";
import { loader } from "@styles/theme/component";
import { SpinnerLoader } from ".";
import { AriaLabelArgTypes, RenderStylePropsArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Feedback/Loading/SpinnerLoader",
  component: SpinnerLoader,
  parameters: {
    layout: "centered",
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
    "aria-label": "Loading",
    message: "Getting ducks in a row...",
    orientation: "horizontal",
  },
});
