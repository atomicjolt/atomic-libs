import preview from "#.storybook/preview";
import React from "react";
import {
  ToolTip,
  ToolTipProps,
  ToolTipTarget,
  ToolTipTrigger,
  ToolTipTriggerProps,
} from ".";
import { Button } from "../../Buttons/Button";
import { TextInput } from "../../Inputs/TextInput";
import { MaterialIcon } from "../../Icons/MaterialIcon";
import { tooltip } from "@styles/theme/component";

// `target` is a story-only arg: the element rendered as the tooltip's target.
// `children` is the tooltip's content; the stories build the trigger's own
// children (target, then tooltip), so its props come without them.
type ToolTipStoryArgs = ToolTipProps &
  Omit<ToolTipTriggerProps, "children"> & { target: React.ReactElement<any> };

const meta = preview.type<{ args: ToolTipStoryArgs }>().meta({
  title: "Overlays/ToolTip",
  args: {
    target: <Button>Hover Me</Button>,
    children: "This is the tooltip content",
  },
  component: ToolTip,
  subcomponents: { ToolTipTrigger, ToolTipTarget },
  parameters: {
    layout: "centered",
    cssprops: { tooltip },
  },
  argTypes: {
    target: {
      table: {
        disable: true,
      },
    },
    triggerRef: {
      table: {
        disable: true,
      },
    },
    trigger: {
      description:
        "By default, open for both focus and hover. Can be set to only open on focus. Set on `ToolTipTrigger`.",
      control: "select",
      options: ["focus", null],
    },
    delay: {
      control: "number",
      description:
        "Delay in milliseconds before the tooltip appears. Set on `ToolTipTrigger`.",
      table: { defaultValue: { summary: "0" } },
    },
    closeDelay: {
      control: "number",
      description:
        "Delay in milliseconds before the tooltip disappears. Set on `ToolTipTrigger`.",
      table: { defaultValue: { summary: "0" } },
    },
    defaultOpen: {
      control: "boolean",
      description:
        "Whether the tooltip should be open by default. Set on `ToolTipTrigger`.",
    },
    isDisabled: {
      control: "boolean",
      description:
        "Whether the tooltip should be disabled. Set on `ToolTipTrigger`.",
    },
    isOpen: {
      control: "boolean",
      description:
        "Control the open state of the tooltip manually. Set on `ToolTipTrigger`.",
    },
    onOpenChange: {
      action: "onOpenChange",
      description:
        "Callback for when the tooltip open state changes. Set on `ToolTipTrigger`.",
      table: {
        category: "Events",
      },
    },
    offset: {
      control: "number",
      description: "The offset of the tooltip from the trigger",
      table: { defaultValue: { summary: "2" } },
    },
  },
});

/** Hover or focus the button. A `ToolTipTrigger` takes two children: the
 * target, then the `ToolTip`. Controls marked "Set on `ToolTipTrigger`" are
 * the trigger's props. */
export const Primary = meta.story({
  render: (args) => {
    const {
      isOpen,
      defaultOpen,
      delay,
      closeDelay,
      onOpenChange,
      isDisabled,
      trigger,
      target,
      ...rest
    } = args;

    return (
      <ToolTipTrigger
        isOpen={isOpen}
        defaultOpen={defaultOpen}
        delay={delay}
        closeDelay={closeDelay}
        isDisabled={isDisabled}
        trigger={trigger}
        onOpenChange={onOpenChange}
      >
        {target}
        <ToolTip {...rest} />
      </ToolTipTrigger>
    );
  },
});

/** `defaultOpen` on `ToolTipTrigger` opens the tooltip on the first render.
 * After that it opens and closes as usual. */
export const DefaultOpen = meta.story({
  render: Primary.input.render,
  args: {
    defaultOpen: true,
  },
});

/** Inputs work as targets too: the tooltip opens when the field is hovered or
 * focused. `placement="bottom"` keeps it clear of the label. */
export const InputTarget = meta.story({
  ...Primary.input,
  args: {
    target: <TextInput label="Label" />,
    placement: "bottom",
  },
});

/** To use an element that isn't focusable, like this heading, wrap it in
 * `ToolTipTarget`. It makes the element focusable, so keyboard users can open
 * the tooltip too. */
export const WithCustomTarget = meta.story({
  ...Primary.input,
  args: {
    target: (
      <ToolTipTarget>
        <h1>Hover Me</h1>
      </ToolTipTarget>
    ),
  },
});

/** An icon on its own isn't focusable. Set `isFocusable` on `MaterialIcon` so
 * keyboard users can reach its tooltip. */
export const IconWithTooltip = meta.story({
  ...Primary.input,
  args: {
    target: (
      <MaterialIcon icon="info" size="large" variant="outlined" isFocusable />
    ),
  },
});

/** With a `delay`, the first tooltip waits before opening. Once one has
 * opened, tooltips are "warmed up": hover another target and its tooltip
 * opens immediately. They stay warm until 500ms (or `closeDelay`, if longer)
 * after the last one closes. Here, hover the first button, wait for its
 * tooltip, then move to the second.
 *
 * `delay` and `closeDelay` are 0 by default, so this only applies when you set
 * a delay. Keyboard focus always opens a tooltip immediately. */
export const WarmupAndCooldown = meta.story({
  render: ({ delay, closeDelay }) => (
    <div style={{ display: "flex", gap: "12px" }}>
      <ToolTipTrigger delay={delay} closeDelay={closeDelay}>
        <Button>Hover me first</Button>
        <ToolTip>I wait for the delay.</ToolTip>
      </ToolTipTrigger>
      <ToolTipTrigger delay={delay} closeDelay={closeDelay}>
        <Button>Then me</Button>
        <ToolTip>I open right away while tooltips are warm.</ToolTip>
      </ToolTipTrigger>
    </div>
  ),
  args: {
    delay: 1000,
    closeDelay: 500,
  },
  // The tooltips' content is fixed here, so hide the content control.
  argTypes: {
    children: { table: { disable: true } },
  },
});
