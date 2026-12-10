import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import { OverlayTriggerArgTypes } from "@sb/helpers";
import { ErrorModal } from ".";

const meta = preview.meta({
  title: "Overlays/Modals/ErrorModal",
  component: ErrorModal,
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
    title: "Error",
    children: "An error has occurred",
    buttonText: "Close",
    isCentered: true,
  },
});
