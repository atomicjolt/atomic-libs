import preview from "#.storybook/preview";
import { FileInput } from ".";

const meta = preview.meta({
  title: "Inputs/Files/FileInput",
  component: FileInput,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      table: {
        defaultValue: { summary: '"medium"' },
      },
    },
    isDisabled: {
      table: {
        defaultValue: { summary: "false" },
      },
    },
    isRequired: {
      table: {
        defaultValue: { summary: "false" },
      },
    },
    isInvalid: {
      table: {
        defaultValue: { summary: "false" },
      },
    },
    file: {
      control: false,
    },
    onChange: {
      action: "onChange",
      table: {
        category: "Events",
      },
    },
  },
});

export const Primary = meta.story({
  args: {
    label: "Choose a file...",
  },
});

export const WithFile = meta.story({
  args: {
    ...Primary.input.args,
    file: new File(["test"], "test.txt"),
  },
  parameters: {
    docs: {
      source: {
        code: `<FileInput
  label="Choose a file..."
  file={new File(["test"], "test.txt")}
/>`,
      },
    },
  },
});

export const WithError = meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please choose a file",
  },
});

export const Disabled = meta.story({
  args: {
    ...Primary.input.args,
    isDisabled: true,
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});
