import { useRef, useState } from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { PlacementArgType } from "@sb/helpers";
import { popover } from "@styles/theme/component";
import { MenuTrigger } from "../../Dropdowns/Menu/MenuTrigger";
import { Popover } from ".";
import { OverlayTrigger } from "../OverlayTrigger";
import { Menu } from "../../Dropdowns/Menu";
import { Button } from "../../Buttons/Button";
import { Item } from "@components/Collection";
import { Flex } from "@components/Layout/Flex";
import { Text } from "@components/Typography/Text";
import { ToggleSwitch } from "@components/Inputs/ToggleSwitch";
import { Card } from "@components/Content/Card";

export default {
  title: "Overlays/Popover",
  component: Popover,
  parameters: {
    layout: "centered",
    cssprops: { popover },
  },
  argTypes: {
    offset: {
      control: "number",
      description:
        "The distance in pixels between the popover and the target element.",
      table: { defaultValue: { summary: "8" } },
    },
    variant: {
      control: "select",
      options: ["popup", "listbox", "menu", "datepicker"],
    },
    isOpen: {
      control: "boolean",
      description:
        "Whether the popover is open or not. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself (see the Standalone story).",
    },
    defaultOpen: {
      control: "boolean",
      description:
        "Whether the popover is open by default. Not needed when paired with a Trigger Wrapper. Ignored inside a trigger wrapper, which controls the state itself.",
      table: { defaultValue: { summary: "false" } },
    },
    placement: {
      ...PlacementArgType.placement,
      table: { defaultValue: { summary: '"bottom"' } },
    },
  },
} as Meta<typeof Popover>;

type Story = StoryObj<typeof Popover>;

/** Press the button. Inside an `OverlayTrigger`, the trigger opens the
 * popover, and clicking outside it or pressing Escape closes it.
 *
 * `variant="popup"` gives it a padded surface with a border and shadow, for
 * content of your own. Restyle it with the `popup-*` theme tokens. Without a
 * variant, a `Popover` has no visual style: it only positions its content. */
export const Default: Story = {
  render: (args) => (
    <OverlayTrigger>
      <Button variant="secondary">Notifications</Button>
      <Popover variant="popup" {...args} style={{ width: "280px" }}>
        <Flex $direction="column" $gap="3">
          <Text $size="4" $weight="bold">
            Notifications
          </Text>
          <ToggleSwitch defaultSelected>Email me about comments</ToggleSwitch>
          <ToggleSwitch>Email me weekly summaries</ToggleSwitch>
        </Flex>
      </Popover>
    </OverlayTrigger>
  ),
};

/** `placement` sets the side the popover prefers. If there isn't room there,
 * it flips to the other side. `offset` sets the gap between the popover and
 * its trigger. */
export const Placement: Story = {
  render: (args) => (
    <Flex $gap="2">
      {(["top", "bottom", "left", "right"] as const).map((placement) => (
        <OverlayTrigger key={placement}>
          <Button variant="secondary">{placement}</Button>
          <Popover variant="popup" {...args} placement={placement}>
            <Text $size="3">Placed {placement}</Text>
          </Popover>
        </OverlayTrigger>
      ))}
    </Flex>
  ),
};

/** The popover sets `--trigger-width` to the trigger's width, so it can match
 * it, as here. A function child receives the same value as `triggerWidth`. */
export const MatchTriggerWidth: Story = {
  render: (args) => (
    <OverlayTrigger>
      <Button variant="secondary" style={{ width: "320px" }}>
        Choose a workspace
      </Button>
      <Popover
        variant="popup"
        {...args}
        style={{ width: "var(--trigger-width)" }}
      >
        <Text $size="3">
          This popover is exactly as wide as the button that opened it.
        </Text>
      </Popover>
    </OverlayTrigger>
  ),
};

/** A `Popover` without a `variant` has no surface of its own, so a `Card`
 * can be the surface. `variant="raised"` gives the card a raised background
 * and a shadow. For a short popup, skip `Card.Panel` and put the content in
 * the card directly, with roomier padding. */
export const WithCard: Story = {
  render: (args) => (
    <OverlayTrigger>
      <Button variant="secondary">Course details</Button>
      <Popover {...args}>
        <Card variant="raised" $p="4" $width="320px">
          <Flex $direction="column" $gap="1">
            <Text $size="1" $weight="bold" $color="accent-clr">
              ASSIGNMENT · 20 POINTS
            </Text>
            <Card.Title>Lab Report: Cell Respiration</Card.Title>
            <Text $size="2" $color="text-clr-secondary">
              Due Friday at 11:59pm. Submit your write-up as a PDF.
            </Text>
          </Flex>
          <Flex $gap="2" $justify="end" $mt="4">
            <Button variant="secondary">Dismiss</Button>
            <Button>Open assignment</Button>
          </Flex>
        </Card>
      </Popover>
    </OverlayTrigger>
  ),
};

/** Menus, selects and date pickers open in a `Popover` too. Their trigger
 * components set its `variant` (`"menu"`, `"listbox"`, `"datepicker"`), which
 * styles it to match. */
export const WithMenu: Story = {
  render: (args) => (
    <MenuTrigger>
      <Button>Actions</Button>
      <Popover {...args}>
        <Menu>
          <Item>Edit</Item>
          <Item>Duplicate</Item>
          <Item>Delete</Item>
        </Menu>
      </Popover>
    </MenuTrigger>
  ),
};

/** Without a trigger wrapper, pass a `triggerRef` to position the popover and
 * control it with `isOpen` / `onOpenChange`. */
export const Standalone: Story = {
  render: function StandalonePopover(args) {
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [isOpen, setIsOpen] = useState(args.isOpen ?? false);
    return (
      <>
        <Button
          ref={triggerRef}
          variant="secondary"
          onPress={() => setIsOpen(!isOpen)}
        >
          Trigger
        </Button>
        <Popover
          variant="popup"
          {...args}
          triggerRef={triggerRef}
          isOpen={isOpen}
          onOpenChange={setIsOpen}
        >
          <Text $size="3">Positioned next to the trigger.</Text>
        </Popover>
      </>
    );
  },
  args: {
    isOpen: true,
  },
  parameters: {
    docs: {
      // An open popover is modal (it locks scrolling), so keep it in an iframe.
      story: { inline: false, height: "200px" },
      source: {
        language: "jsx",
        code: `
const triggerRef = useRef(null);
const [isOpen, setIsOpen] = useState(true);

<Button ref={triggerRef} onPress={() => setIsOpen(!isOpen)}>Trigger</Button>
<Popover variant="popup" triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <Text $size="3">Positioned next to the trigger.</Text>
</Popover>
        `,
      },
    },
  },
};
