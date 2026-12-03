import preview from "#.storybook/preview";
import { Group } from ".";
import { Button } from "../../Buttons/Button";
import { TextInput } from "../../Inputs/TextInput";
import { FlexArgTypes, LayoutArgTypes, RenderPropsArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Layout/Group",
  component: Group,
  parameters: {
    layout: "centered",
    primaryStyleProps: ["$direction"],
  },

  argTypes: {
    ...RenderPropsArgTypes,
    ...LayoutArgTypes,
    ...FlexArgTypes,
    isMerged: { control: "boolean" },
    $direction: {
      ...FlexArgTypes.$direction,
      table: {
        ...FlexArgTypes.$direction?.table,
        defaultValue: { summary: '"row"' },
      },
    },
  },
});

export const Buttons = meta.story({
  render: (args) => (
    <Group {...args}>
      <Button variant="secondary">Button 1</Button>
      <Button variant="secondary">Button 2</Button>
      <Button variant="secondary">Button 3</Button>
    </Group>
  ),
  args: {
    isMerged: true,
  },
});

export const InputsAndButton = meta.story({
  render: (args) => (
    <Group {...args}>
      <TextInput aria-label="Username" placeholder="Username" />
      <TextInput aria-label="Password" placeholder="Password" />
      <Button variant="primary">Login</Button>
    </Group>
  ),
  args: {
    isMerged: true,
  },
});

export const Vertical = meta.story({
  render: (args) => (
    <Group {...args}>
      <Button variant="secondary">Button 1</Button>
      <Button variant="secondary">Button 2</Button>
      <Button variant="secondary">Button 3</Button>
    </Group>
  ),
  args: {
    isMerged: true,
    $direction: "column",
  },
});
