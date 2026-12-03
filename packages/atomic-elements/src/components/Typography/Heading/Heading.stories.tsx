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
      <Heading {...args} $size="9">
        Size 9
      </Heading>
      <Heading {...args} $size="8">
        Size 8
      </Heading>
      <Heading {...args} $size="7">
        Size 7
      </Heading>
      <Heading {...args} $size="6">
        Size 6
      </Heading>
      <Heading {...args} $size="5">
        Size 5
      </Heading>
      <Heading {...args} $size="4">
        Size 4
      </Heading>
      <Heading {...args} $size="3">
        Size 3
      </Heading>
      <Heading {...args} $size="2">
        Size 2
      </Heading>
      <Heading {...args} $size="1">
        Size 1
      </Heading>
    </Flex>
  ),
});

export const Levels = meta.story({
  render: (args) => (
    <Flex $direction="column" $gap="2">
      <Heading {...args} as="h1">
        Heading h1
      </Heading>
      <Heading {...args} as="h2">
        Heading h2
      </Heading>
      <Heading {...args} as="h3">
        Heading h3
      </Heading>
      <Heading {...args} as="h4">
        Heading h4
      </Heading>
      <Heading {...args} as="h5">
        Heading h5
      </Heading>
      <Heading {...args} as="h6">
        Heading h6
      </Heading>
    </Flex>
  ),
});
