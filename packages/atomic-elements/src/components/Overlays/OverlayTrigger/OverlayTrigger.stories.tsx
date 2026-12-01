import { useState } from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { OverlayTrigger } from ".";
import { Pressable } from "./Pressable";
import { Popover } from "../Popover";
import { Modal } from "../Modal";
import { Button } from "../../Buttons/Button";
import { IconButton } from "../../Buttons/IconButton";
import { Flex } from "@components/Layout/Flex";
import { View } from "@components/Layout/View";
import { Text } from "@components/Typography/Text";
import { OverlayTriggerArgTypes } from "@sb/helpers";

export default {
  title: "Overlays/OverlayTrigger",
  component: OverlayTrigger,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    ...OverlayTriggerArgTypes,
    children: {
      control: false,
      description:
        "The trigger element followed by the overlay element (e.g. `Popover` or `Modal`).",
    },
    type: {
      control: "select",
      description:
        "The kind of overlay it opens. Sets the trigger's `aria-haspopup`, so assistive technology announces what pressing it will do.",
      options: ["dialog", "menu", "listbox", "tree", "grid"],
    },
  },
} as Meta<typeof OverlayTrigger>;

type Story = StoryObj<typeof OverlayTrigger>;

// A surface for the example popovers (a Popover has none of its own).
const surface = {
  "--popover-min-height": "auto",
  "--popover-radius": "var(--radius)",
  "--popover-border": "1px solid var(--border-clr)",
  "--popover-box-shadow": "var(--shadow-md)",
  background: "var(--background-clr-raised)",
} as React.CSSProperties;

/** `OverlayTrigger` takes two children: the trigger, then the overlay. Pressing
 * the trigger opens the overlay; it closes on Escape, or for a popover, a
 * click outside. The trigger can be any component that handles presses, like
 * `Button` or `IconButton`. */
export const Primary: Story = {
  render: (args) => (
    <OverlayTrigger {...args}>
      <Button variant="secondary">What's new?</Button>
      <Popover style={surface}>
        <View $p="4" style={{ width: "280px" }}>
          <Flex $direction="column" $gap="2">
            <Text $size="4" $weight="bold">
              New this week
            </Text>
            <Text $size="3" $color="text-clr-secondary">
              Search is faster, and you can now pin your favorite projects.
            </Text>
          </Flex>
        </View>
      </Popover>
    </OverlayTrigger>
  ),
};

/** The same trigger opens a `Modal`. Pass the modal's children as a function
 * to get `close`, and call it from the modal's buttons. */
export const WithModal: Story = {
  render: (args) => (
    <OverlayTrigger {...args}>
      <Button>Delete project</Button>
      <Modal $width="420px">
        {(close) => (
          <>
            <Modal.Header>
              <Modal.Title>Delete project?</Modal.Title>
              <IconButton
                icon="close"
                variant="ghost"
                aria-label="Close"
                onPress={close}
              />
            </Modal.Header>
            <Modal.Body>
              <Text $size="3">
                This deletes the project and everything in it. You can't undo
                this.
              </Text>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onPress={close}>
                Cancel
              </Button>
              <Button variant="error" onPress={close}>
                Delete
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </OverlayTrigger>
  ),
  parameters: {
    docs: {
      // An open modal covers the page, so keep it in an iframe.
      story: { inline: false, height: "320px" },
    },
  },
};

/** By default the trigger keeps the open state itself. To control it, pass
 * `isOpen` and `onOpenChange`, here so the page can show whether it's open.
 * `defaultOpen` opens it on the first render instead. */
export const Controlled: Story = {
  render: function ControlledTrigger(args) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <Flex $direction="column" $align="center" $gap="3">
        <OverlayTrigger {...args} isOpen={isOpen} onOpenChange={setIsOpen}>
          <Button variant="secondary">Toggle details</Button>
          <Popover style={surface}>
            <View $p="3">
              <Text $size="3">Details go here.</Text>
            </View>
          </Popover>
        </OverlayTrigger>
        <Text $size="3" $color="text-clr-secondary">
          The popover is {isOpen ? "open" : "closed"}.
        </Text>
      </Flex>
    );
  },
};

/** To use an element that isn't a component like `Button` as the trigger,
 * wrap it in `Pressable`. The element must still be focusable and have an
 * interactive role, as this one does with `tabIndex={0}` and `role="button"`,
 * so keyboard and screen reader users can use it. */
export const CustomTriggerTarget: Story = {
  render: (args) => (
    <OverlayTrigger {...args}>
      <Pressable>
        <span
          role="button"
          tabIndex={0}
          aria-label="Account"
          style={{
            display: "grid",
            placeItems: "center",
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "var(--accent-clr)",
            color: "var(--text-clr-on-accent)",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          AL
        </span>
      </Pressable>
      <Popover style={surface}>
        <View $p="4">
          <Flex $direction="column" $gap="1">
            <Text $size="4" $weight="bold">
              Ada Lovelace
            </Text>
            <Text $size="3" $color="text-clr-secondary">
              ada@example.com
            </Text>
          </Flex>
        </View>
      </Popover>
    </OverlayTrigger>
  ),
};
