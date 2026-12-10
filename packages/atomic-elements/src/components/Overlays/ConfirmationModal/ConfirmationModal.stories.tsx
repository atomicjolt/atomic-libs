import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import { OverlayTriggerArgTypes } from "@sb/helpers";
import { ConfirmationModal } from ".";

const meta = preview.meta({
  title: "Overlays/Modals/ConfirmationModal",
  component: ConfirmationModal,
  args: {
    onOpenChange: fn(),
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: "400px",
      },
    },
  },
  argTypes: {
    ...OverlayTriggerArgTypes,
    $width: {
      table: { defaultValue: { summary: '"400px"' } },
    },
  },
});

export const Primary = meta.story({
  args: {
    isOpen: true,
    title: "Delete Post?",
    children:
      "Are you sure you want to delete this post? This action cannot be undone.",
    confirmText: "Delete",
    isCentered: true,
  },
});
