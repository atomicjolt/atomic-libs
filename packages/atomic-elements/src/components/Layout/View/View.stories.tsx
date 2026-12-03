import preview from "#.storybook/preview";
import { View } from ".";
import {
  BackgroundArgTypes,
  LayoutArgTypes,
  RenderPropsArgTypes,
} from "@sb/helpers";

const meta = preview.meta({
  title: "Layout/View",
  component: View,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    ...RenderPropsArgTypes,
    ...LayoutArgTypes,
    ...BackgroundArgTypes,
    $display: {
      control: "select",
      options: ["block", "inline", "inline-block", "none"],
      description: "CSS display value of the element.",
    },
  },
});

export const Primary = meta.story({
  args: {
    style: { fontSize: "25px" },
    children: "Hello, World!",
  },
});
