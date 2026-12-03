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

const chips = (
  <ChipGroupField.List key="list">
    <Chip id="news">News</Chip>
    <Chip id="travel">Travel</Chip>
    <Chip id="gaming">Gaming</Chip>
    <Chip id="shopping">Shopping</Chip>
  </ChipGroupField.List>
);

export const Primary = meta.story({
  args: {
    children: [<Label key="label">Label</Label>, chips],
  },
});

export const Removable = meta.story({
  args: {
    ...Primary.input.args,
    onRemove: fn(),
  },
});

export const Selectable = meta.story({
  args: {
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"],
    children: [
      <Label key="label">Interests</Label>,
      <Message key="message">Pick the topics you want to follow</Message>,
      chips,
    ],
  },
});

export const Invalid = meta.story({
  args: {
    isInvalid: true,
    children: [
      <Label key="label">Interests</Label>,
      chips,
      <ErrorMessage key="error">Pick at least one topic</ErrorMessage>,
    ],
  },
});
