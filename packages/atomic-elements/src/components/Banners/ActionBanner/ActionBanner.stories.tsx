import preview from "#.storybook/preview";
import { ActionBanner } from ".";
import { banner } from "@styles/theme/component";
import { RenderPropsArgTypes } from "@sb/helpers";
import { fn } from "storybook/test";

const meta = preview.meta({
  title: "Feedback/Messages/ActionBanner",
  component: ActionBanner,
  parameters: {
    cssprops: { banner },
  },
  argTypes: {
    ...RenderPropsArgTypes,
    onPress: {
      control: false,
      description: "Called when the action button is pressed",
      table: {
        category: "Events",
      },
    },
    variant: {
      control: "select",
      options: ["info", "warning", "success", "error"],
    },
    buttonVariant: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "link",
        "success",
        "error",
        "inverted",
        "content",
        "border",
        "ghost",
      ],
      table: {
        type: {
          summary:
            '"primary" | "secondary" | "link" | "success" | "error" | "inverted" | "content" | "border" | "ghost"',
        },
      },
    },
  },
});

export const Info = meta.story({
  args: {
    variant: "info",
    children:
      "Article Posted! Now just wait for the comments to start rolling in",
    icon: "info",
    buttonText: "Go to Post",
    onPress: fn(),
  },
});

export const Upgrade = meta.story({
  args: {
    variant: "info",
    children:
      "Your trial expires in 30 Days. Upgrade now to re-enable Atomic Assessments",
    icon: "new_releases",
    buttonText: "Upgrade Now",
    onPress: fn(),
  },
});
