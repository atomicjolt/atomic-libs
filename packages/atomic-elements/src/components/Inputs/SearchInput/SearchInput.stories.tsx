import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import { SearchInput } from ".";
import {
  RenderStylePropsArgTypes,
  TextInputControls,
  LoadingArgTypes,
} from "@sb/helpers";
import { input } from "@styles/theme/component";

const meta = preview.meta({
  title: "Inputs/Text/SearchInput",
  component: SearchInput,
  parameters: {
    layout: "centered",
    cssprops: { input },
  },
  argTypes: {
    // SearchInput renders its own children and has no `style` prop.
    className: RenderStylePropsArgTypes.className,
    ...TextInputControls,
    ...LoadingArgTypes,
    size: {
      table: {
        defaultValue: { summary: '"medium"' },
      },
    },
    onSubmit: {
      control: false,
      description:
        "Called with the current value when the user presses Enter or the search button",
      table: { category: "Events" },
    },
    onChange: {
      control: false,
      description: "Called with the new value when the text changes",
      table: { category: "Events" },
    },
  },
});

export const Primary = meta.story({
  args: {
    label: "Search input label",
    onChange: fn(),
    onSubmit: fn(),
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});
