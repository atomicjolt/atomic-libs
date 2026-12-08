import preview from "#.storybook/preview";
import { DismissableBanner } from ".";
import { banner } from "@styles/theme/component";
import { RenderPropsArgTypes } from "@sb/helpers";
import { fn } from "storybook/test";

const meta = preview.meta({
  title: "Feedback/Messages/DismissableBanner",
  component: DismissableBanner,
  parameters: {
    cssprops: { banner },
  },
  argTypes: {
    ...RenderPropsArgTypes,
    variant: {
      control: "select",
      options: ["info", "warning", "success", "error"],
    },
    iconVariant: {
      control: "select",
      options: ["default", "outlined", "round", "sharp", "two-tone"],
    },
  },
});

export const Info = meta.story({
  args: {
    children: "Notification Settings Saved",
    variant: "info",
    icon: "info",
    onDismiss: fn(),
  },
});

export const Success = meta.story({
  args: {
    children: "Course published",
    variant: "success",
    icon: "check_circle",
    onDismiss: fn(),
  },
});

export const Warning = meta.story({
  args: {
    children: "Your session expires in 5 minutes",
    variant: "warning",
    icon: "warning",
    onDismiss: fn(),
  },
});

/** For errors and warnings, `ErrorBanner` and `WarningBanner` set the variant
 * and icon for you. */
export const ErrorState = meta.story({
  name: "Error",
  args: {
    children: "Something went wrong",
    variant: "error",
    icon: "error",
    onDismiss: fn(),
  },
});
