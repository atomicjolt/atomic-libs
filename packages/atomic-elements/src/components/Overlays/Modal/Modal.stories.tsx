import { Meta, StoryObj } from "@storybook/react-vite";
import { Modal } from ".";
import { IconButton } from "../../Buttons/IconButton";
import { Button } from "../../Buttons/Button";
import { MaterialIcon } from "../../Icons/MaterialIcon";
import { OverlayTrigger } from "../OverlayTrigger";
import { Text } from "@components/Typography/Text";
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

/** The parts are optional: a modal can hold any content. */
export const WithCustomContent: Story = {
  args: {
    ...Primary.args,
    children: (
      <Text $size="20px">
        You are able to put whatever content you'd like into the modal, the
        helper components are there for the common use cases.
      </Text>
    ),
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: `
<Modal isOpen>
  <Text $size="20px">
    You are able to put whatever content you'd like into the modal, the
    helper components are there for the common use cases.
  </Text>
</Modal>
        `,
      },
    },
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
