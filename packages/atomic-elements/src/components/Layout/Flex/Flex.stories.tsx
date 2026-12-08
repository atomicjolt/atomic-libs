import preview from "#.storybook/preview";
import { Flex } from ".";
import { View } from "@components/Layout/View";
import { Button } from "@components/Buttons/Button";
import { Heading } from "@components/Typography/Heading";
import { Text } from "@components/Typography/Text";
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

/** A toolbar: a title on one side and actions on the other. */
export const Toolbar = meta.story({
  render: (args) => (
    <Flex {...args}>
      <Heading as="h2" $size="5">
        Assignments
      </Heading>
      <Flex $gap="2">
        <Button variant="secondary">Import</Button>
        <Button>New assignment</Button>
      </Flex>
    </Flex>
  ),
  args: {
    $align: "center",
    $justify: "space-between",
    $gap: "3",
  },
});

/**
 * A fixed-width sidebar beside content that takes the rest of the row. The
 * flex-item props go on the children: `$flexBasis` and `$flexShrink="0"` keep
 * the sidebar's width, and `$flexGrow="1"` lets the content fill the space.
 */
export const Sidebar = meta.story({
  render: (args) => (
    <Flex {...args}>
      <View
        $flexBasis="200px"
        $flexShrink="0"
        $p="3"
        $bg="background-clr-subtle"
      >
        <Text $size="3">Sidebar</Text>
      </View>
      <View $flexGrow="1" $p="3" $bg="accent-clr-subtle">
        <Text $size="3">Main content</Text>
      </View>
    </Flex>
  ),
  args: {
    $gap: "3",
  },
});
