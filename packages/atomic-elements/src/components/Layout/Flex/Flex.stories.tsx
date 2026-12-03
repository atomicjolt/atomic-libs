import preview from "#.storybook/preview";
import { Flex } from ".";
import { View } from "@components/Layout/View";
import { FlexArgTypes, LayoutArgTypes, RenderPropsArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Layout/Flex",
  component: Flex,
  parameters: {
    primaryStyleProps: [
      "$direction",
      "$gap",
      "$gapX",
      "$gapY",
      "$align",
      "$justify",
      "$wrap",
      "$display",
    ],
  },
  argTypes: {
    ...RenderPropsArgTypes,
    ...LayoutArgTypes,
    ...FlexArgTypes,
    $display: {
      ...FlexArgTypes.$display,
      description: "CSS display value of the container.",
      table: {
        ...FlexArgTypes.$display?.table,
        defaultValue: { summary: '"flex"' },
      },
    },
    $direction: {
      ...FlexArgTypes.$direction,
      description: "Main axis direction (flex-direction).",
    },
    $wrap: {
      ...FlexArgTypes.$wrap,
      description: "Whether children wrap onto new lines (flex-wrap).",
    },
    $justify: {
      ...FlexArgTypes.$justify,
      description: "Main-axis alignment of the children (justify-content).",
    },
    $align: {
      ...FlexArgTypes.$align,
      description: "Cross-axis alignment of the children (align-items).",
    },
    $gap: {
      ...FlexArgTypes.$gap,
      description: "Gap between children. A spacing step or a CSS length.",
    },
    $gapX: {
      ...FlexArgTypes.$gapX,
      description:
        "Horizontal gap between children (column-gap). A spacing step or a CSS length.",
    },
    $gapY: {
      ...FlexArgTypes.$gapY,
      description:
        "Vertical gap between children (row-gap). A spacing step or a CSS length.",
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <Flex {...args}>
      <View $flexBasis="64px" $height="64px" $bg="primary100" />
      <View $flexBasis="64px" $height="64px" $bg="primary200" />
      <View $flexBasis="64px" $height="64px" $bg="primary300" />
      <View $flexBasis="64px" $height="64px" $bg="primary400" />
      <View $flexBasis="64px" $height="64px" $bg="primary500" />
      <View $flexBasis="64px" $height="64px" $bg="primary600" />
      <View $flexBasis="64px" $height="64px" $bg="primary700" />
      <View $flexBasis="64px" $height="64px" $bg="primary800" />
      <View $flexBasis="64px" $height="64px" $bg="primary900" />
    </Flex>
  ),
  args: {
    $direction: "row",
    $gap: "3",
    $height: "64px",
  },
});

export const FlexWrap = meta.story({
  render: (args) => (
    <Flex {...args}>
      <View $flexBasis="64px" $height="64px" $bg="primary100" />
      <View $flexBasis="64px" $height="64px" $bg="primary200" />
      <View $flexBasis="64px" $height="64px" $bg="primary300" />
      <View $flexBasis="64px" $height="64px" $bg="primary400" />
      <View $flexBasis="64px" $height="64px" $bg="primary500" />
      <View $flexBasis="64px" $height="64px" $bg="primary600" />
      <View $flexBasis="64px" $height="64px" $bg="primary700" />
      <View $flexBasis="64px" $height="64px" $bg="primary800" />
      <View $flexBasis="64px" $height="64px" $bg="primary900" />
    </Flex>
  ),
  args: {
    $direction: "row",
    $gap: "16px",
    $wrap: "wrap",
    $maxWidth: "250px",
  },
});
