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

const meta = preview.meta({
  title: "Content/Chips/ChipGroup",
  component: ChipGroup,
  parameters: {
    layout: "centered",
    cssprops: { chip },
  },
  argTypes: {
    ...InputControls,
    ...MultiSelectionArgTypes,
    ...LoadingArgTypes,
    children: {
      control: false,
      description: "`Chip` elements to render",
    },
    // Not supported by ChipGroup: isReadOnly and placeholder aren't in its
    // props, and name is accepted but ignored.
    isReadOnly: { table: { disable: true } },
    placeholder: { table: { disable: true } },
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
  args: {
    label: "Chip Group",
    children: [
      <Chip key="news" id="news">
        News
      </Chip>,
      <Chip key="travel" id="travel">
        Travel
      </Chip>,
      <Chip key="gaming" id="gaming">
        Gaming
      </Chip>,
      <Chip key="shopping" id="shopping">
        Shopping
      </Chip>,
    ],
  },
});

export const RemoveChip = meta.story({
  args: {
    ...Primary.input.args,
    onRemove: fn(),
  },
});

export const MultipleSelection = meta.story({
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "shopping"],
  },
});

export const DisabledChips = meta.story({
  args: {
    ...Primary.input.args,
    disabledKeys: ["shopping"],
  },
});

export const InlineLabel = meta.story({
  args: {
    ...Primary.input.args,
    labelPlacement: "inline",
  },
});

export const WithMessage = meta.story({
  args: {
    ...Primary.input.args,
    message: "Pick the topics you're interested in",
  },
});

export const WithError = meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Pick at least one topic",
  },
});
