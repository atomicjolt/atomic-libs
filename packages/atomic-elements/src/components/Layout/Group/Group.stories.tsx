import preview from "#.storybook/preview";
import { Group } from ".";
import { Button } from "../../Buttons/Button";
import { TextInput } from "../../Inputs/TextInput";
import { FlexArgTypes, LayoutArgTypes, RenderPropsArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Layout/Group",
  component: Group,
  parameters: {
    layout: "centered",
    primaryStyleProps: ["$direction"],
  },

  argTypes: {
    ...RenderPropsArgTypes,
    ...LayoutArgTypes,
    ...FlexArgTypes,
    isMerged: { control: "boolean" },
    $direction: {
      ...FlexArgTypes.$direction,
      table: {
        ...FlexArgTypes.$direction?.table,
        defaultValue: { summary: '"row"' },
      },
    },
  },
});

export const Buttons = meta.story({
  args: {
    isMerged: true,
    children: [
      <Button key="1" variant="secondary">
        Button 1
      </Button>,
      <Button key="2" variant="secondary">
        Button 2
      </Button>,
      <Button key="3" variant="secondary">
        Button 3
      </Button>,
    ],
  },
});

export const InputsAndButton = meta.story({
  args: {
    isMerged: true,
    children: [
      <TextInput key="1" aria-label="Username" placeholder="Username" />,
      <TextInput key="2" aria-label="Password" placeholder="Password" />,
      <Button key="3" variant="primary">
        Login
      </Button>,
    ],
  },
});

export const Vertical = meta.story({
  args: {
    isMerged: true,
    $direction: "column",
    children: [
      <Button key="1" variant="secondary">
        Button 1
      </Button>,
      <Button key="2" variant="secondary">
        Button 2
      </Button>,
      <Button key="3" variant="secondary">
        Button 3
      </Button>,
    ],
  },
});
