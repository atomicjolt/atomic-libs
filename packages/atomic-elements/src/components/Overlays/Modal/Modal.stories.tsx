import { useState } from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { Modal } from ".";
import { IconButton } from "../../Buttons/IconButton";
import { Button } from "../../Buttons/Button";
import { MaterialIcon } from "../../Icons/MaterialIcon";
import { OverlayTrigger } from "../OverlayTrigger";
import { Text } from "@components/Typography/Text";
import { TextInput } from "@components/Inputs/TextInput";
import { TextAreaInput } from "@components/Inputs/TextAreaInput";
import { Heading } from "@components/Typography/Heading";
import { Flex } from "@components/Layout/Flex";
import { View } from "@components/Layout/View";
import {
  DimensionsArgTypes,
  OverflowArgTypes,
  OverlayTriggerArgTypes,
  PositionArgTypes,
  RenderPropsArgTypes,
  SpacingArgTypes,
} from "@sb/helpers";

const meta: Meta<typeof Modal> = {
  title: "Overlays/Modals/Modal",
  component: Modal,
  parameters: {
    layout: "centered",
    docs: {
      story: {
        inline: false,
        height: "400px",
      },
    },
  },
  argTypes: {
    ...RenderPropsArgTypes,
    ...SpacingArgTypes,
    ...DimensionsArgTypes,
    ...PositionArgTypes,
    ...OverflowArgTypes,
    ...OverlayTriggerArgTypes,
    $width: {
      ...DimensionsArgTypes.$width,
      table: {
        ...DimensionsArgTypes.$width.table,
        defaultValue: { summary: '"100%"' },
      },
    },
    $maxWidth: {
      ...DimensionsArgTypes.$maxWidth,
      table: {
        ...DimensionsArgTypes.$maxWidth.table,
        defaultValue: { summary: '"800px"' },
      },
    },
    $p: {
      ...SpacingArgTypes.$p,
      table: {
        ...SpacingArgTypes.$p.table,
        defaultValue: { summary: '"5"' },
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Modal>;

// The stories render in iframes on the docs page (`inline: false` above), so a
// fixed-position modal doesn't cover the page. Storybook's generated "Show
// code" snippets break for these stories, so most set `parameters.docs.source`
// by hand: keep it in sync when you change a story.

/** A modal built from its parts: `Modal.Header` (a row; `Modal.Title` grows
 * to push the close button to the end), `Modal.Body` (adds space above and
 * below) and `Modal.Footer` (right-aligns its buttons). Each part is
 * optional. `isOpen` keeps this one open. */
export const Primary: Story = {
  args: {
    isOpen: true,
    children: [
      <Modal.Header key="header">
        <Modal.Title>Title</Modal.Title>
        <IconButton icon="close" variant="ghost" />
      </Modal.Header>,
      <Modal.Body key="body">
        <Text $size="3">This is the content of the modal</Text>
      </Modal.Body>,
      <Modal.Footer key="footer">
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary">Save</Button>
      </Modal.Footer>,
    ],
  },
};

/** [`OverlayTrigger`](?path=/docs/elements-overlays-overlaytrigger--overview)
 * manages the open state: its first child (here a `Button`) opens the modal.
 * Pass the modal's children as a function to get a `close` function, and call
 * it from the modal's buttons. Without a trigger, control the modal with
 * `isOpen` and `onOpenChange`. */
export const WithOverlayTrigger: Story = {
  render: (args) => {
    return (
      <OverlayTrigger>
        <Button>Open Modal</Button>
        <Modal {...args}>
          {(close) => (
            <>
              <Modal.Header>
                <Modal.Title>Modal Title</Modal.Title>
                <IconButton icon="close" variant="ghost" onPress={close} />
              </Modal.Header>
              <Modal.Body>
                <Text $size="3">Modal Body</Text>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onPress={close}>
                  Cancel
                </Button>
                <Button variant="primary" onPress={close}>
                  Save
                </Button>
              </Modal.Footer>
            </>
          )}
        </Modal>
      </OverlayTrigger>
    );
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: `
<OverlayTrigger>
  <Button>Open Modal</Button>
  <Modal>
    {(close) => (
      <>
        <Modal.Header>
          <Modal.Title>Modal Title</Modal.Title>
          <IconButton icon="close" variant="ghost" onPress={close} />
        </Modal.Header>
        <Modal.Body>
          <Text $size="3">Modal Body</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={close}>Save</Button>
        </Modal.Footer>
      </>
    )}
  </Modal>
</OverlayTrigger>
        `,
      },
    },
  },
};

/** Without `OverlayTrigger`, keep the open state yourself: pass it as
 * `isOpen`, and update it from `onOpenChange` (called when the user presses
 * Escape) and from your own buttons. */
export const Controlled: Story = {
  render: function ControlledModal(args) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onPress={() => setIsOpen(true)}>Open Modal</Button>
        <Modal {...args} isOpen={isOpen} onOpenChange={setIsOpen}>
          <Modal.Header>
            <Modal.Title>Discard changes?</Modal.Title>
            <IconButton
              icon="close"
              variant="ghost"
              aria-label="Close"
              onPress={() => setIsOpen(false)}
            />
          </Modal.Header>
          <Modal.Body>
            <Text $size="3">
              You have unsaved changes. If you leave now, they will be lost.
            </Text>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onPress={() => setIsOpen(false)}>
              Keep editing
            </Button>
            <Button variant="error" onPress={() => setIsOpen(false)}>
              Discard
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: `
const [isOpen, setIsOpen] = useState(false);

<Button onPress={() => setIsOpen(true)}>Open Modal</Button>
<Modal isOpen={isOpen} onOpenChange={setIsOpen}>
  <Modal.Header>
    <Modal.Title>Discard changes?</Modal.Title>
    <IconButton icon="close" variant="ghost" aria-label="Close" onPress={() => setIsOpen(false)} />
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">You have unsaved changes. If you leave now, they will be lost.</Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onPress={() => setIsOpen(false)}>Keep editing</Button>
    <Button variant="error" onPress={() => setIsOpen(false)}>Discard</Button>
  </Modal.Footer>
</Modal>
        `,
      },
    },
  },
};

/** A form in a modal. When it opens, focus moves into the modal (here, to the
 * first field), and stays inside it until the modal closes. Then it returns to
 * the button that opened it. */
export const WithForm: Story = {
  render: (args) => (
    <OverlayTrigger>
      <Button>Edit profile</Button>
      <Modal $width="480px" {...args}>
        {(close) => (
          <>
            <Modal.Header>
              <Modal.Title>Edit profile</Modal.Title>
              <IconButton
                icon="close"
                variant="ghost"
                aria-label="Close"
                onPress={close}
              />
            </Modal.Header>
            <Modal.Body>
              <Flex $direction="column" $gap="3">
                <TextInput label="Name" defaultValue="Ada Lovelace" autoFocus />
                <TextInput
                  label="Email"
                  type="email"
                  defaultValue="ada@example.com"
                />
                <TextAreaInput label="Bio" />
              </Flex>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onPress={close}>
                Cancel
              </Button>
              <Button variant="primary" onPress={close}>
                Save
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </OverlayTrigger>
  ),
  parameters: {
    docs: {
      story: { height: "520px" },
      source: {
        language: "jsx",
        code: `
<OverlayTrigger>
  <Button>Edit profile</Button>
  <Modal $width="480px">
    {(close) => (
      <>
        <Modal.Header>
          <Modal.Title>Edit profile</Modal.Title>
          <IconButton icon="close" variant="ghost" aria-label="Close" onPress={close} />
        </Modal.Header>
        <Modal.Body>
          <Flex $direction="column" $gap="3">
            <TextInput label="Name" defaultValue="Ada Lovelace" autoFocus />
            <TextInput label="Email" type="email" defaultValue="ada@example.com" />
            <TextAreaInput label="Bio" />
          </Flex>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={close}>Save</Button>
        </Modal.Footer>
      </>
    )}
  </Modal>
</OverlayTrigger>
        `,
      },
    },
  },
};

/** A modal grows with its content. When it's taller than the window, the
 * whole modal scrolls, header and footer included. To keep them in view, cap
 * the modal's height and let only `Modal.Body` scroll, as here. */
export const LongContent: Story = {
  args: {
    isOpen: true,
    $maxHeight: "80vh",
    style: { display: "flex", flexDirection: "column" },
    children: [
      <Modal.Header key="header">
        <Modal.Title>Terms of service</Modal.Title>
      </Modal.Header>,
      <Modal.Body key="body" style={{ overflowY: "auto" }}>
        <Flex $direction="column" $gap="3">
          {Array.from({ length: 12 }, (_, i) => (
            <Text key={i} $size="3">
              {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed do eiusmod tempor incididunt ut labore et dolore magna
              aliqua. Ut enim ad minim veniam, quis nostrud exercitation
              ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </Text>
          ))}
        </Flex>
      </Modal.Body>,
      <Modal.Footer key="footer">
        <Button variant="secondary">Decline</Button>
        <Button variant="primary">Accept</Button>
      </Modal.Footer>,
    ],
  },
  parameters: {
    docs: {
      story: { height: "500px" },
      source: {
        language: "jsx",
        code: `
<Modal isOpen $maxHeight="80vh" style={{ display: "flex", flexDirection: "column" }}>
  <Modal.Header>
    <Modal.Title>Terms of service</Modal.Title>
  </Modal.Header>
  <Modal.Body style={{ overflowY: "auto" }}>
    {/* long content */}
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary">Decline</Button>
    <Button variant="primary">Accept</Button>
  </Modal.Footer>
</Modal>
        `,
      },
    },
  },
};

/** The same parts work for small, single-purpose modals. Size the modal with
 * style props, here `$width`. */
export const PopupModal: Story = {
  args: {
    ...Primary.args,
    $width: "400px",
    children: (
      <>
        <Modal.Header>
          <MaterialIcon icon="check" />
          <Modal.Title>Your Download is Ready!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Text $size="3">
            Your download is ready! Click the button below to download your
            file.
          </Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success">
            <MaterialIcon icon="download" />
            Download
          </Button>
        </Modal.Footer>
      </>
    ),
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: `
<Modal isOpen $width="400px">
  <Modal.Header>
    <MaterialIcon icon="check" />
    <Modal.Title>Your Download is Ready!</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">
      Your download is ready! Click the button below to download your file.
    </Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="success">
      <MaterialIcon icon="download" />
      Download
    </Button>
  </Modal.Footer>
</Modal>
        `,
      },
    },
  },
};

/** The parts are optional: a modal can hold any content. This one lays out
 * its own content with `Flex`, and sets `$width` to keep it compact. */
export const WithCustomContent: Story = {
  args: {
    ...Primary.args,
    $width: "420px",
    children: (
      <Flex $direction="column" $align="center" $gap="3">
        <View
          $bg="accent-clr-subtle"
          style={{
            color: "var(--accent-clr)",
            borderRadius: "50%",
            width: "64px",
            height: "64px",
            display: "grid",
            placeItems: "center",
          }}
        >
          <MaterialIcon icon="rocket_launch" size="large" />
        </View>
        <Heading $size="5" $align="center">
          Welcome to your new workspace
        </Heading>
        <Text $size="3" $align="center" $color="text-clr-secondary">
          Everything is set up. Take a quick tour to see where things are, or
          jump straight in.
        </Text>
        <Flex $gap="2" $mt="2">
          <Button variant="secondary">Maybe later</Button>
          <Button variant="primary">Take the tour</Button>
        </Flex>
      </Flex>
    ),
  },
};

/** A modal sits near the top of the viewport by default. `isCentered` centers
 * it vertically. */
export const Centered: Story = {
  args: {
    ...Primary.args,
    isCentered: true,
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: `
<Modal isOpen isCentered>
  <Modal.Header>
    <Modal.Title>Title</Modal.Title>
    <IconButton icon="close" variant="ghost" />
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">This is the content of the modal</Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary">Cancel</Button>
    <Button variant="primary">Save</Button>
  </Modal.Footer>
</Modal>
        `,
      },
    },
  },
};
