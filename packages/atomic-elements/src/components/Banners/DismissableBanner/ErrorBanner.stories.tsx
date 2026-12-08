import preview from "#.storybook/preview";
import { ErrorBanner } from ".";
import { banner } from "@styles/theme/component";
import { RenderPropsArgTypes } from "@sb/helpers";
import { expect, fn } from "storybook/test";

const meta = preview.meta({
  title: "Feedback/Messages/ErrorBanner",
  component: ErrorBanner,
  parameters: {
    cssprops: { banner },
  },
  argTypes: {
    ...RenderPropsArgTypes,
  },
});

export const Default = meta.story({
  args: {
    children: "Couldn't save your changes. Check your connection and try again.",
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
    children: "This course has been deleted.",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
});
