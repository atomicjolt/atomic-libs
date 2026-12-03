import preview from "#.storybook/preview";
import { OverlayTriggerArgTypes, RenderStylePropsArgTypes } from "@sb/helpers";
import { ErrorModal } from ".";

const meta = preview.meta({
  title: "Overlays/Modals/ErrorModal",
  component: ErrorModal,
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
    ...RenderStylePropsArgTypes,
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
