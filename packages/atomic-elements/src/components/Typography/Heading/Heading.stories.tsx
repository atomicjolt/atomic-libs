import preview from "#.storybook/preview";
import { Heading } from ".";
import { Flex } from "@components/Layout/Flex";
import {
  ColorArgTypes,
  DimensionsArgTypes,
  MarginArgTypes,
  RenderPropsArgTypes,
  TypographyArgTypes,
} from "@sb/helpers";

const meta = preview.meta({
  title: "Typography/Heading",
  component: Heading,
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
    ...RenderPropsArgTypes,
    ...MarginArgTypes,
    ...TypographyArgTypes,
    ...ColorArgTypes,
    ...DimensionsArgTypes,
    $size: {
      ...TypographyArgTypes.$size,
      table: {
        ...TypographyArgTypes.$size?.table,
        defaultValue: { summary: '"6"' },
      },
    },
    $m: {
      ...MarginArgTypes.$m,
      table: {
        ...MarginArgTypes.$m?.table,
        defaultValue: { summary: '"0"' },
      },
    },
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
      options: ["h1", "h2", "h3", "h4", "h5", "h6"],
      description:
        "The semantic element to use for the heading. Does not affect styling.",
    },
  },
});

export const Primary = meta.story({
  args: {
    children: "Heading",
  },
});

export const Sizes = meta.story({
  render: (args) => (
    <Flex $direction="column" $gap="2">
      {(["9", "8", "7", "6", "5", "4", "3", "2", "1"] as const).map((size) => (
        <Heading key={size} {...args} $size={size}>
          Size {size}
        </Heading>
      ))}
    </Flex>
  ),
});

export const Levels = meta.story({
  render: (args) => (
    <Flex $direction="column" $gap="2">
      {(["h1", "h2", "h3", "h4", "h5", "h6"] as const).map((level) => (
        <Heading key={level} {...args} as={level}>
          Heading {level}
        </Heading>
      ))}
    </Flex>
  ),
});
