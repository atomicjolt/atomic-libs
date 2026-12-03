import preview from "#.storybook/preview";
import React from "react";
import { DismissableBanner, ErrorBanner, WarningBanner } from ".";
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

export const Error = meta.story({
  render: (props) => <ErrorBanner {...props} />,
  args: {
    children: "Something went wrong",
  },
});

export const Warning = meta.story({
  render: (props) => <WarningBanner {...props} />,
  args: {
    children: "Something went wrong",
  },
});
