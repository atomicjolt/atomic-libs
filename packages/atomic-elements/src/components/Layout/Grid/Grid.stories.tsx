import preview from "#.storybook/preview";
import { Grid } from ".";
import { LayoutArgTypes, RenderPropsArgTypes } from "@sb/helpers";
import { SpacingSteps } from "@styles/spacing";
import { View } from "../View";
import { Text } from "../../Typography/Text";

const meta = preview.meta({
  title: "Layout/Grid",
  component: Grid,
  parameters: {
    primaryStyleProps: [
      "$columns",
      "$rows",
      "$areas",
      "$flow",
      "$gap",
      "$gapX",
      "$gapY",
      "$align",
      "$justify",
      "$display",
    ],
  },

  argTypes: {
    ...RenderPropsArgTypes,
    ...LayoutArgTypes,
    $display: {
      control: "select",
      options: ["grid", "inline-grid", "none"],
      description: "CSS display value of the grid container.",
      table: { defaultValue: { summary: '"grid"' } },
    },
    $columns: {
      control: "text",
      description:
        "The number of columns in the grid. Can be a scale step (1 - 9) or any valid CSS value.",
    },
    $rows: {
      control: "text",
      description:
        "The number of rows in the grid. Can be a scale step (1 - 9) or any valid CSS value.",
    },
    $areas: {
      control: "text",
      description:
        "The names of the grid areas. Each name is separated by a space.",
    },
    $flow: {
      control: "select",
      options: ["row", "column", "dense", "row-dense", "column-dense"],
      description:
        "How auto-placed items flow into the grid (grid-auto-flow). The `-dense` values also back-fill earlier gaps.",
    },
    $align: {
      control: "select",
      options: ["start", "end", "center", "stretch", "baseline"],
      description:
        "How items are aligned within their grid areas (align-items).",
    },
    $justify: {
      control: "select",
      options: [
        "start",
        "end",
        "center",
        "space-between",
        "space-around",
        "space-evenly",
      ],
      description:
        "How the grid's tracks are distributed along the inline axis (justify-content).",
    },
    $gap: {
      control: "select",
      options: SpacingSteps,
      description:
        "The gap between the grid items. Can be a spacing step or any valid CSS value.",
    },
    $gapX: {
      control: "select",
      options: SpacingSteps,
      description:
        "The horizontal gap between the grid items. Can be a spacing step or any valid CSS value.",
    },
    $gapY: {
      control: "select",
      options: SpacingSteps,
      description:
        "The vertical gap between the grid items. Can be a spacing step or any valid CSS value.",
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <Grid {...args}>
      <View $bg="primary100" />
      <View $bg="primary200" />
      <View $bg="primary300" />
      <View $bg="primary400" />
      <View $bg="primary500" />
      <View $bg="primary600" />
      <View $bg="primary700" />
      <View $bg="primary800" />
      <View $bg="primary900" />
    </Grid>
  ),
  args: {
    $columns: "3",
    $gap: "3",
    $rows: "repeat(3, 64px)",
    $width: "auto",
  },
});

/**
 * A page layout: a header across the top, then a sidebar and the main
 * content. `$columns` and `$rows` take track sizes, and the header spans every
 * column with `$gridColumn="1 / -1"`.
 */
export const PageLayout = meta.story({
  render: (args) => (
    <Grid {...args}>
      <View $gridColumn="1 / -1" $p="3" $bg="accent-clr-subtle">
        <Text $size="3">Header</Text>
      </View>
      <View $p="3" $bg="background-clr-subtle">
        <Text $size="3">Sidebar</Text>
      </View>
      <View $p="3" $bg="background-clr-subtle">
        <Text $size="3">Main content</Text>
      </View>
    </Grid>
  ),
  args: {
    $columns: "200px 1fr",
    $rows: "auto 240px",
    $gap: "3",
  },
});
