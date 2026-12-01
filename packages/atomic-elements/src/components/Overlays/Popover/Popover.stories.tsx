import { useRef, useState } from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { PlacementArgType } from "@sb/helpers";
import { MenuTrigger } from "../../Dropdowns/Menu/MenuTrigger";
import { Popover } from ".";
import { OverlayTrigger } from "../OverlayTrigger";
import { Menu } from "../../Dropdowns/Menu";
import { Button } from "../../Buttons/Button";
import { Item } from "@components/Collection";
import { Flex } from "@components/Layout/Flex";
import { View } from "@components/Layout/View";
import { Text } from "@components/Typography/Text";
import { ToggleSwitch } from "@components/Inputs/ToggleSwitch";

export default {
  title: "Overlays/Popover",
  component: Popover,
  parameters: {
    layout: "centered",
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
      options: ["listbox", "menu", "datepicker"],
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

// A Popover only positions its content: it has no background, border or
// shadow of its own. These give it a surface, through its --popover-* CSS
// variables and a background.
const surface = {
  "--popover-min-height": "auto",
  "--popover-radius": "var(--radius)",
  "--popover-border": "1px solid var(--border-clr)",
  "--popover-box-shadow": "var(--shadow-md)",
  background: "var(--background-clr-raised)",
} as React.CSSProperties;

/** Press the button. Inside an `OverlayTrigger`, the trigger opens the
 * popover, and clicking outside it or pressing Escape closes it.
 *
 * A `Popover` has no visual style of its own; it only positions its content.
 * Give it a surface with its `--popover-*` CSS variables (`--popover-radius`,
 * `--popover-border`, `--popover-box-shadow`, `--popover-min-height`) and a
 * background, as these stories do through `style`. */
export const Default: Story = {
  render: (args) => (
    <OverlayTrigger>
      <Button variant="secondary">Notifications</Button>
      <Popover {...args} style={surface}>
        <View $p="4" style={{ width: "280px" }}>
          <Flex $direction="column" $gap="3">
            <Text $size="4" $weight="bold">
              Notifications
            </Text>
            <ToggleSwitch defaultSelected>Email me about comments</ToggleSwitch>
            <ToggleSwitch>Email me weekly summaries</ToggleSwitch>
          </Flex>
        </View>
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
          <Popover {...args} placement={placement} style={surface}>
            <View $p="3">
              <Text $size="3">Placed {placement}</Text>
            </View>
          </Popover>
        </OverlayTrigger>
      ))}
    </Flex>
  ),
};

/** The popover sets `--trigger-width` to the trigger's width, so its content
 * can match it, as here. A function child receives the same value as
 * `triggerWidth`. */
export const MatchTriggerWidth: Story = {
  render: (args) => (
    <OverlayTrigger>
      <Button variant="secondary" style={{ width: "320px" }}>
        Choose a workspace
      </Button>
      <Popover {...args} style={surface}>
        <View $p="3" style={{ width: "var(--trigger-width)" }}>
          <Text $size="3">
            This popover is exactly as wide as the button that opened it.
          </Text>
        </View>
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
          {...args}
          triggerRef={triggerRef}
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          style={surface}
        >
          <View $p="3">
            <Text $size="3">Positioned next to the trigger.</Text>
          </View>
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
<Popover triggerRef={triggerRef} isOpen={isOpen} onOpenChange={setIsOpen}>
  <View $p="3">
    <Text $size="3">Positioned next to the trigger.</Text>
  </View>
</Popover>
        `,
      },
    },
  },
};
