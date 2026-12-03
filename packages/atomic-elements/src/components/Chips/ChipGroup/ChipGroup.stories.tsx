import preview from "#.storybook/preview";
import { ChipGroup } from ".";
import {
  InputControls,
  LoadingArgTypes,
  MultiSelectionArgTypes,
} from "@sb/helpers";
import { chip } from "@styles/theme/component";
import { Chip } from "../Chip";
import { fn } from "storybook/test";

// ChipGroup's props don't include isReadOnly or placeholder, so leave those
// controls out.
const {
  isReadOnly: _isReadOnly,
  placeholder: _placeholder,
  ...inputControls
} = InputControls;

const meta = preview.meta({
  title: "Content/Chips/ChipGroup",
  component: ChipGroup,
  // Each story renders its own children.
  args: {
    children: undefined,
  },
  parameters: {
    layout: "centered",
    cssprops: { chip },
  },
  argTypes: {
    ...inputControls,
    ...MultiSelectionArgTypes,
    ...LoadingArgTypes,
    children: {
      control: false,
      description: "`Chip` elements to render",
    },
    // Accepted but ignored by ChipGroup.
    name: { table: { disable: true } },
    onRemove: {
      description: "Function to call when a chip is removed",
      table: {
        category: "Events",
      },
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <ChipGroup {...args}>
      <Chip id="news">News</Chip>
      <Chip id="travel">Travel</Chip>
      <Chip id="gaming">Gaming</Chip>
      <Chip id="shopping">Shopping</Chip>
    </ChipGroup>
  ),
  args: {
    label: "Chip Group",
  },
});

export const RemoveChip = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    onRemove: fn(),
  },
});

export const MultipleSelection = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "shopping"],
  },
});

export const DisabledChips = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    disabledKeys: ["shopping"],
  },
});

export const InlineLabel = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    labelPlacement: "inline",
  },
});

export const WithMessage = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    message: "Pick the topics you're interested in",
  },
});

export const WithError = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Pick at least one topic",
  },
});
