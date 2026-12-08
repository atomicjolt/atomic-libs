import preview from "#.storybook/preview";
import { WarningBanner } from ".";
import { banner } from "@styles/theme/component";
import { RenderPropsArgTypes } from "@sb/helpers";
import { expect, fn } from "storybook/test";

const meta = preview.meta({
  title: "Feedback/Messages/WarningBanner",
  component: WarningBanner,
  parameters: {
    cssprops: { banner },
  },
  argTypes: {
    ...RenderPropsArgTypes,
  },
});

export const Default = meta.story({
  args: {
    children: "This assignment is past its due date. New submissions will be marked late.",
    onDismiss: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /dismiss/i }));
    await expect(args.onDismiss).toHaveBeenCalledOnce();
  },
});

/** Without `onDismiss`, there's no dismiss button: the user can't close it. */
export const NotDismissable = meta.story({
  args: {
    children: "Grades for this course are not yet published.",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
});
