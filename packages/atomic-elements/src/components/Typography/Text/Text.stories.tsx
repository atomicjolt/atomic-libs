import preview from "#.storybook/preview";
import { Text } from ".";
import {
  ColorArgTypes,
  DimensionsArgTypes,
  MarginArgTypes,
  RenderPropsArgTypes,
  TypographyArgTypes,
} from "@sb/helpers";
import { Link } from "../Link";
import { View } from "../../Layout/View";

const meta = preview.meta({
  title: "Typography/Text",
  component: Text,
  parameters: {
    primaryStyleProps: [
      "$size",
      "$weight",
      "$color",
      "$align",
      "$lineHeight",
      "$letterSpacing",
      "$wrap",
      "$truncate",
      "$clamp",
      "$decoration",
      "$transform",
    ],
  },
  argTypes: {
    ...MarginArgTypes,
    ...RenderPropsArgTypes,
    ...TypographyArgTypes,
    ...ColorArgTypes,
    ...DimensionsArgTypes,
    $color: {
      ...ColorArgTypes.$color,
      table: {
        ...ColorArgTypes.$color?.table,
        defaultValue: { summary: '"text-clr"' },
      },
    },
    $align: {
      ...TypographyArgTypes.$align,
      description: "Horizontal text alignment.",
    },
    as: {
      control: "select",
      options: ["div", "span", "p", "label"],
    },
  },
});

export const Primary = meta.story({
  args: {
    as: "div",
    $size: "3",
    children: "The quick brown fox jumps over the lazy dog",
  },
});

export const WithLink = meta.story({
  render: (args) => (
    <Text {...args}>
      The quick brown fox jumps over the{" "}
      <Link target="_blank" href="https://example.com">
        lazy dog
      </Link>
    </Text>
  ),
  args: {
    as: "p",
    $size: "3",
  },
});

export const Truncated = meta.story({
  render: (args) => {
    return (
      <View $maxWidth="250px">
        <Text {...args}>The quick brown fox jumps over the lazy dog</Text>
      </View>
    );
  },
  args: {
    ...Primary.input.args,
    $truncate: true,
  },
});

export const Clamped = meta.story({
  args: {
    ...Primary.input.args,
    children: `Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!`,
    $clamp: "2",
    $maxWidth: "250px",
  },
});
