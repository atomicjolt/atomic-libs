import preview from "#.storybook/preview";
import { StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { DropZone } from ".";
import { Flex } from "@components/Layout/Flex";

const meta = preview.meta({
  title: "Inputs/Files/DropZone",
  component: DropZone,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <Flex $align="center" $gap="12px">
        <div
          draggable
          style={{
            backgroundColor: "#333",
            color: "#fff",
            fontSize: "16px",
            borderRadius: "4px",
            padding: "8px",
          }}
        >
          Draggable Element
        </div>
        <Story />
      </Flex>
    ),
  ],
  argTypes: {
    onDrop: { table: { category: "Events" } },
    onDropActivate: { table: { category: "Events" } },
    onDropEnter: { table: { category: "Events" } },
    onDropExit: { table: { category: "Events" } },
    onDropMove: { table: { category: "Events" } },
    children: {
      control: false,
    },
  },
});

type Story = StoryObj<typeof DropZone>;

export const Primary = meta.story({
  args: {
    onDrop: fn(),
    onDropActivate: fn(),
    onDropEnter: fn(),
    onDropExit: fn(),
    onDropMove: fn(),

    children: (
      <div
        style={{
          width: "200px",
          height: "200px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          border: "1px dashed black",
          borderRadius: "4px",
        }}
      >
        Drop object here
      </div>
    ),
  },
});
