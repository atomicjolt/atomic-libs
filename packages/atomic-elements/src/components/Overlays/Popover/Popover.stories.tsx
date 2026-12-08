import preview from "#.storybook/preview";
import { useRef, useState } from "react";
import { expect, screen } from "storybook/test";
import { PlacementArgType } from "@sb/helpers";
import { popover } from "@styles/theme/component";
import { MenuTrigger } from "../../Dropdowns/Menu/MenuTrigger";
import { Popover } from ".";
import { OverlayTrigger } from "../OverlayTrigger";
import { Menu } from "../../Dropdowns/Menu";
import { Button } from "../../Buttons/Button";
import { Item } from "@components/Collection";
import { Card } from "@components/Content/Card";
import { Flex } from "@components/Layout/Flex";
import { Text } from "@components/Typography/Text";
import { ToggleSwitch } from "@components/Inputs/ToggleSwitch";

const meta = preview.meta({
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
});

/** Press the button. Inside an `OverlayTrigger`, the trigger opens the
 * popover, and clicking outside it or pressing Escape closes it.
 *
 * `variant="popup"` gives it a padded surface with a border and shadow, for
 * content of your own. Restyle it with the `popup-*` theme tokens. Without a
 * variant, a `Popover` has no visual style: it only positions its content. */
export const Default = meta.story({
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
});

/** `placement` sets the side the popover prefers. If there isn't room there,
 * it flips to the other side. `offset` sets the gap between the popover and
 * its trigger. */
export const Placement = meta.story({
  render: (args) => (
    <Flex $gap="2">
      <OverlayTrigger>
        <Button variant="secondary">top</Button>
        <Popover variant="popup" {...args} placement="top">
          <Text $size="3">Placed top</Text>
        </Popover>
      </OverlayTrigger>
      <OverlayTrigger>
        <Button variant="secondary">bottom</Button>
        <Popover variant="popup" {...args} placement="bottom">
          <Text $size="3">Placed bottom</Text>
        </Popover>
      </OverlayTrigger>
      <OverlayTrigger>
        <Button variant="secondary">left</Button>
        <Popover variant="popup" {...args} placement="left">
          <Text $size="3">Placed left</Text>
        </Popover>
      </OverlayTrigger>
      <OverlayTrigger>
        <Button variant="secondary">right</Button>
        <Popover variant="popup" {...args} placement="right">
          <Text $size="3">Placed right</Text>
        </Popover>
      </OverlayTrigger>
    </Flex>
  ),
});

/** The popover sets `--trigger-width` to the trigger's width, so it can match
 * it, as here. A function child receives the same value as `triggerWidth`. */
export const MatchTriggerWidth = meta.story({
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
});

/** For a structured surface, leave out the `variant` and make a
 * `<Card variant="raised">` the popover's child: the card draws the
 * background, border and shadow, and its header, panels and footer lay out
 * the content. */
export const WithCard = meta.story({
  render: function PopoverWithCard(args) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <OverlayTrigger isOpen={isOpen} onOpenChange={setIsOpen}>
        <Button variant="secondary">Notification settings</Button>
        <Popover {...args} style={{ width: "320px" }}>
          <Card variant="raised">
            <Card.Header>
              <Card.Title>Notifications</Card.Title>
            </Card.Header>
            <Card.Panel>
              <Flex $direction="column" $gap="3">
                <ToggleSwitch defaultSelected>
                  Email me about comments
                </ToggleSwitch>
                <ToggleSwitch>Email me weekly summaries</ToggleSwitch>
              </Flex>
            </Card.Panel>
            <Card.Footer>
              <Button variant="secondary" onPress={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button onPress={() => setIsOpen(false)}>Save</Button>
            </Card.Footer>
          </Card>
        </Popover>
      </OverlayTrigger>
    );
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Notification settings" })
    );
    // The popover renders in a portal, outside the story's canvas.
    await expect(await screen.findByText("Notifications")).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await expect(screen.queryByText("Notifications")).not.toBeInTheDocument();
  },
});

/** Menus, selects and date pickers open in a `Popover` too. Their trigger
 * components set its `variant` (`"menu"`, `"listbox"`, `"datepicker"`), which
 * styles it to match. */
export const WithMenu = meta.story({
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
});

/** Without a trigger wrapper, pass a `triggerRef` to position the popover and
 * control it with `isOpen` / `onOpenChange`. */
export const Standalone = meta.story({
  render: function StandalonePopover(args) {
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [isOpen, setIsOpen] = useState(true);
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
});
