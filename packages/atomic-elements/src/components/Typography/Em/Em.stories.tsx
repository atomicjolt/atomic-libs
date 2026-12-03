import preview from "#.storybook/preview";
import { Em } from ".";
import { Text } from "../Text";
import {
  ColorArgTypes,
  MarginArgTypes,
  RenderPropsArgTypes,
} from "@sb/helpers";

const meta = preview.meta({
  title: "Typography/Em",
  component: Em,
  argTypes: {
    ...RenderPropsArgTypes,
    ...MarginArgTypes,
    ...ColorArgTypes,
  },
});

export const Primary = meta.story({
  render: (args) => (
    <Text $size="3">
      The most important step a man can take; it's not the first one, is it?{" "}
      <Em {...args}>{args.children}</Em>
    </Text>
  ),
  args: {
    children: "It's the next one.",
  },
});
