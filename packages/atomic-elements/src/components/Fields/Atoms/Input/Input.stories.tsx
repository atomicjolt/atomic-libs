import preview from "#.storybook/preview";
import { LoadingArgTypes } from "@sb/helpers";
import { Input } from ".";

const meta = preview.meta({
  title: "Fields/Parts/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    ...LoadingArgTypes,
  },
});

export const Primary = meta.story({
  args: {
    placeholder: "Type something...",
    type: "text",
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});
