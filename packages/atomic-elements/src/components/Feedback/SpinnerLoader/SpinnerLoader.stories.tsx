import preview from "#.storybook/preview";
import { expect } from "storybook/test";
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

/** Without an `aria-label`, the spinner is decorative and hidden from screen
 * readers. Use it this way only when something nearby already says what's
 * loading, such as the label of a loading button. */
export const Decorative = meta.story({
  args: {
    placement: "inline",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("progressbar")).toBeNull();
    await expect(canvas.getByTestId("spinner-svg")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
  },
});
