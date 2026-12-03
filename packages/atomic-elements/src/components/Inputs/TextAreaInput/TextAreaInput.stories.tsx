import preview from "#.storybook/preview";
import { TextAreaInput } from ".";
import { TextInputControls, LoadingArgTypes } from "@sb/helpers";
import { input, textarea } from "@styles/theme/component";

const meta = preview.meta({
  title: "Inputs/Text/TextAreaInput",
  component: TextAreaInput,
  parameters: {
    cssprops: { input, textarea },
  },
  argTypes: {
    ...TextInputControls,
    ...LoadingArgTypes,
    size: {
      table: {
        defaultValue: { summary: '"medium"' },
      },
    },
    onChange: {
      action: "changed",
      description: "Called with the new value when the text changes",
      table: { category: "Events" },
    },
  },
});

export const Primary = meta.story({
  args: {
    defaultValue: "Textarea content",
    size: "full",
    label: "Textarea label",
    message: "1000 characters",
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});
