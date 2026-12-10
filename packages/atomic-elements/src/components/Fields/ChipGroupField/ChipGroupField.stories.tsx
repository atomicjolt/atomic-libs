import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import { MultiSelectionArgTypes } from "@sb/helpers";
import { ChipGroupField } from ".";
import { Label } from "../Atoms/Label";
import { Message } from "../Atoms/Message";
import { ErrorMessage } from "../Atoms/ErrorMessage";
import { Chip } from "@components/Chips/Chip";

const meta = preview.meta({
  title: "Fields/ChipGroupField",
  component: ChipGroupField,
  parameters: {
    layout: "centered",
  },
  // Each story renders its own children.
  args: {
    onSelectionChange: fn(),
    children: undefined,
  },
  argTypes: {
    // Options match the chip ids used in the stories below.
    ...MultiSelectionArgTypes,
    size: {
      table: { defaultValue: { summary: '"medium"' } },
    },
    onRemove: {
      action: "onRemove",
      description: "Handler called when a user deletes a chip",
      table: {
        category: "Events",
      },
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <ChipGroupField {...args}>
      <Label>Label</Label>
      <ChipGroupField.List>
        <Chip id="news">News</Chip>
        <Chip id="travel">Travel</Chip>
        <Chip id="gaming">Gaming</Chip>
        <Chip id="shopping">Shopping</Chip>
      </ChipGroupField.List>
    </ChipGroupField>
  ),
});

export const Removable = meta.story({
  ...Primary.input,
  args: {
    onRemove: fn(),
  },
});

export const Selectable = meta.story({
  render: (args) => (
    <ChipGroupField {...args}>
      <Label>Interests</Label>
      <Message>Pick the topics you want to follow</Message>
      <ChipGroupField.List>
        <Chip id="news">News</Chip>
        <Chip id="travel">Travel</Chip>
        <Chip id="gaming">Gaming</Chip>
        <Chip id="shopping">Shopping</Chip>
      </ChipGroupField.List>
    </ChipGroupField>
  ),
  args: {
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"],
  },
});

export const Invalid = meta.story({
  render: (args) => (
    <ChipGroupField {...args}>
      <Label>Interests</Label>
      <ChipGroupField.List>
        <Chip id="news">News</Chip>
        <Chip id="travel">Travel</Chip>
        <Chip id="gaming">Gaming</Chip>
        <Chip id="shopping">Shopping</Chip>
      </ChipGroupField.List>
      <ErrorMessage>Pick at least one topic</ErrorMessage>
    </ChipGroupField>
  ),
  args: {
    isInvalid: true,
  },
});
