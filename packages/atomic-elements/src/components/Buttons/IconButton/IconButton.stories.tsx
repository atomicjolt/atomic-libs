import preview from "#.storybook/preview";
import { IconButton } from ".";
import { meta as buttonMeta } from "../Button/Button.stories";
import { button } from "@styles/theme/component";

// IconButtonProps omits children (the icon is the content), so leave
// Button's children argType out.
const { children: _children, ...buttonArgTypes } = buttonMeta.input.argTypes ?? {};

const meta = preview.meta({
  title: "Actions/IconButton",
  component: IconButton,
  parameters: {
    layout: "centered",
    cssprops: { button },
  },
  // IconButton gets no docgen (see docs/storybook-audit.md, G9), so it
  // reuses Button's explicit argTypes and adds its own.
  argTypes: {
    ...buttonArgTypes,
    icon: {
      control: "text",
      description: "Name of the Material Icon to render, e.g. `more_vert`",
    },
    variant: {
      ...buttonMeta.input.argTypes?.variant,
      table: {
        ...buttonMeta.input.argTypes?.variant?.table,
        defaultValue: { summary: '"border"' },
      },
    },
    size: {
      ...buttonMeta.input.argTypes?.size,
      options: ["small", "medium", "large"],
      description: "Size of the button and its icon.",
      table: {
        ...buttonMeta.input.argTypes?.size?.table,
        defaultValue: { summary: '"medium"' },
      },
    },
    iconVariant: {
      control: "select",
      options: ["default", "outlined", "round", "sharp", "two-tone"],
      description: "The Material Icons set to use",
      table: {
        defaultValue: { summary: '"default"' },
      },
    },
  },
});

export const Primary = meta.story({
  args: {
    icon: "more_vert",
    "aria-label": "More options",
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading...",
  },
});
