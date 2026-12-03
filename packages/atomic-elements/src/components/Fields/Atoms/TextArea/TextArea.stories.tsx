import preview from "#.storybook/preview";
import { LoadingArgTypes } from "@sb/helpers";
import { TextArea } from ".";

const meta = preview.meta({
  title: "Fields/Parts/TextArea",
  component: TextArea,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    ...LoadingArgTypes,
  },
});

export const Primary = meta.story({
  args: {
    placeholder: "Placeholder",
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});
