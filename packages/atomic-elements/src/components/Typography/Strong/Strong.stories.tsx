import preview from "#.storybook/preview";
import { Text } from "../Text";
import { Strong } from ".";
import {
  ColorArgTypes,
  MarginArgTypes,
  RenderPropsArgTypes,
} from "@sb/helpers";

const meta = preview.meta({
  title: "Typography/Strong",
  component: Strong,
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
      <Strong {...args}>{args.children}</Strong>
    </Text>
  ),
  args: {
    children: "It's the next one.",
  },
});
