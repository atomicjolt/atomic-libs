import preview from "#.storybook/preview";
import type { CSSProperties } from "react";
import { Button } from ".";
import {
  AriaLabelArgTypes,
  LoadingArgTypes,
  PressableArgTypes,
  RenderPropsArgTypes,
} from "@sb/helpers";
import { MaterialIcon } from "@components/Icons/MaterialIcon";
import { Flex } from "@components/Layout/Flex";
import { button } from "@styles/theme/component";
import { expect, fn } from "storybook/test";

export const meta = preview.meta({
  title: "Actions/Button",
  // `meta` is exported for IconButton's stories to reuse; it isn't a story.
  excludeStories: ["meta"],
  component: Button,
  parameters: {
    layout: "centered",
    cssprops: { button },
  },
  // Button gets no docgen (see docs/storybook-audit.md, G9), so every prop
  // the table should show needs an explicit argType here.
  argTypes: {
    ...PressableArgTypes,
    ...RenderPropsArgTypes,
    ...AriaLabelArgTypes,
    children: {
      ...RenderPropsArgTypes.children,
      control: "text",
      description:
        "Content of the button. Can also be a function that receives the button's render state.",
    },
    variant: {
      control: "select",
      description: "Button variant controls the presentation of the button.",
      options: [
        "primary",
        "secondary",
        "link",
        "error",
        "success",
        "inverted",
        "content",
        "border",
        "ghost",
      ],
      table: {
        defaultValue: { summary: '"primary"' },
      },
    },
    size: {
      control: "select",
      options: ["small", "medium", "large", "full", "auto"],
      description:
        "Width of the button. `auto` fits the content and `full` fills the container.",
      table: {
        defaultValue: { summary: '"auto"' },
      },
    },
    as: {
      control: "select",
      options: ["button", "a"],
      description: "The element to render the button as.",
      table: {
        defaultValue: { summary: '"a" when `href` is set, otherwise "button"' },
      },
    },
    href: {
      control: "text",
      description:
        "URL to link to. When set, the button renders as an `<a>` element.",
    },
    target: {
      control: "select",
      options: ["_blank", "_self", "_parent", "_top"],
      description:
        "Where to open `href`, e.g. `_blank` for a new tab. Only applies when the button renders as a link.",
    },
    rel: {
      control: "text",
      description:
        "Relationship of the linked URL, e.g. `noopener noreferrer` for an external page opened in a new tab. Only applies when the button renders as a link.",
    },
    slot: {
      control: "text",
      description:
        "Slot name, used to pick up props from a parent component (for example `previous-month` inside a Calendar).",
    },
    isDisabled: {
      control: "boolean",
      description: "If true, the button will not be clickable.",
      table: {
        category: "State",
      },
    },
    isLoading: {
      ...LoadingArgTypes.isLoading,
      description:
        "Shows a loading spinner in place of the content. The button stays pressable.",
      table: {
        ...LoadingArgTypes.isLoading?.table,
        defaultValue: { summary: "false" },
      },
    },
    loadingLabel: {
      ...LoadingArgTypes.loadingLabel,
      description:
        "Label announced to screen readers while loading. Replaces the button's `aria-label` while `isLoading` is true.",
    },
    loadingComplete: {
      control: "boolean",
      description:
        "Transitions the loading spinner to a checkmark. Use with `isLoading`.",
      table: {
        category: "State",
        defaultValue: { summary: "false" },
      },
    },
    type: {
      control: "select",
      description: "The type of button.",
      options: ["button", "submit", "reset"],
      table: {
        defaultValue: { summary: '"button"' },
      },
    },
    excludeFromTabOrder: {
      control: "boolean",
      description:
        "If true, the button will be excluded from the tab order and will not be focusable via keyboard navigation.",
    },
  },
});

export const Primary = meta.story({
  args: {
    children: "Primary",
    variant: "primary",
    onPress: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Primary" }));
    await expect(args.onPress).toHaveBeenCalled();
  },
});

export const Secondary = meta.story({
  args: {
    ...Primary.input.args,
    children: "Secondary",
    variant: "secondary",
  },
});

export const Link = meta.story({
  args: {
    ...Primary.input.args,
    children: "Link",
    variant: "link",
  },
});

export const Error = meta.story({
  args: {
    ...Primary.input.args,
    children: "Error",
    variant: "error",
  },
});

export const Success = meta.story({
  args: {
    ...Primary.input.args,
    children: "Success",
    variant: "success",
  },
});

export const Inverted = meta.story({
  args: {
    ...Primary.input.args,
    children: "Inverted",
    variant: "inverted",
  },
});

export const Content = meta.story({
  args: {
    ...Primary.input.args,
    children: "Content",
    variant: "content",
  },
});

export const Border = meta.story({
  args: {
    ...Primary.input.args,
    children: "Border",
    variant: "border",
  },
});

export const Ghost = meta.story({
  args: {
    ...Primary.input.args,
    children: "Ghost",
    variant: "ghost",
  },
});

export const Disabled = meta.story({
  args: {
    ...Primary.input.args,
    children: "Disabled",
    isDisabled: true,
  },
});

export const Sizes = meta.story({
  render: (args) => (
    <Flex $gap="8px" $align="center">
      <Button {...args} size="small">
        Small
      </Button>
      <Button {...args} size="medium">
        Medium
      </Button>
      <Button {...args} size="large">
        Large
      </Button>
    </Flex>
  ),
  args: {
    ...Primary.input.args,
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
  },
  play: async ({ canvas }) => {
    // Named by loadingLabel; the spinner inside is decorative.
    await expect(
      canvas.getByRole("button", { name: "Now Loading" })
    ).toBeInTheDocument();
    await expect(canvas.queryByRole("progressbar")).toBeNull();
  },
});

export const LoadingComplete = meta.story({
  args: {
    ...Primary.input.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
    loadingComplete: true,
  },
});

export const WithIcon = meta.story({
  argTypes: {
    children: {
      control: false,
    },
  },
  render: (args) => (
    <Button {...args}>
      <MaterialIcon icon="add" />
      Primary
    </Button>
  ),
  args: {
    variant: "primary",
  },
});

/** With `href`, the button renders as an `<a>` element. `target="_blank"`
 * opens the URL in a new tab. */
export const AsLink = meta.story({
  args: {
    children: "Visit Atomic Jolt",
    variant: "primary",
    href: "https://www.atomicjolt.com",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Visit Atomic Jolt" });
    await expect(link).toHaveAttribute("href", "https://www.atomicjolt.com");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
});
