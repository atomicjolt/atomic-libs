import preview from "#.storybook/preview";
import { ComboInput } from ".";
import { MaterialIcon } from "../../Icons/MaterialIcon";
import { IconButton } from "../../Buttons/IconButton";
import { Input } from "../Atoms/Input";
import { NumberField } from "../NumberField";
import { Group } from "@components/Layout/Group";
import { Text } from "@components/Typography/Text";
import { LoadingArgTypes, RenderPropsArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Fields/ComboInput",
  component: ComboInput,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    ...RenderPropsArgTypes,
    padding: {
      control: "select",
      options: ["left", "right", "both"],
    },
    ...LoadingArgTypes,
  },
});

export const Primary = meta.story({
  args: {
    children: [
      <MaterialIcon icon="search" key="icon" />,
      <Input placeholder="Search" key="actual-input" />,
    ],
    padding: "both",
  },
});

export const Loading = meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
});

export const NumberInputWithSearch = meta.story({
  render: (args) => <ComboInput {...args}></ComboInput>,
  args: {
    padding: "left",
    children: [
      <Input key="input" />,
      <Text key="text" $size="3">
        /10
      </Text>,
      <IconButton icon="search" variant="ghost" key="icon" />,
    ],
  },
});

export const NumberFieldWithButtons = meta.story({
  render: (args) => (
    <NumberField>
      <ComboInput {...args}>
        <Input />
        <Group>
          <IconButton slot="decrement" icon="remove" variant="ghost" />
          <IconButton slot="increment" icon="add" variant="ghost" />
        </Group>
      </ComboInput>
    </NumberField>
  ),
  args: {
    padding: "left",
  },
});
