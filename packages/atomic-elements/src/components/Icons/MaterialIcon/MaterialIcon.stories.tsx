import preview from "#.storybook/preview";
import { MaterialIcon } from ".";

const meta = preview.meta({
  title: "Content/Icons/MaterialIcon",
  component: MaterialIcon,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      description: "Size of the icon",
      table: { defaultValue: { summary: '"medium"' } },
    },
    isDisabled: {
      description: "Applies disabled styling (`data-disabled`)",
      table: { defaultValue: { summary: "false" } },
    },
    isFocusable: {
      description: "Makes the icon focusable",
      table: { defaultValue: { summary: "false" } },
    },
  },
});

export const Primary = meta.story({
  args: {
    icon: "house",
    size: "large",
  },
});
