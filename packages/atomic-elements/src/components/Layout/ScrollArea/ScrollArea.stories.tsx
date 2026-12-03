import preview from "#.storybook/preview";
import { ScrollArea } from ".";
import { Flex } from "../Flex";
import { View } from "../View";
import { scrollArea } from "@styles/theme/component";
import { RenderPropsArgTypes } from "@sb/helpers";

const meta = preview.meta({
  title: "Layout/ScrollArea",
  component: ScrollArea,
  subcomponents: {
    "ScrollArea.Viewport": ScrollArea.Viewport,
    "ScrollArea.Bar": ScrollArea.Bar,
  },
  parameters: {
    cssprops: { scrollArea },
  },
  argTypes: {
    ...RenderPropsArgTypes,
  },
});

const gradient =
  "linear-gradient(135deg, #2a7b9b 0%, #57c785 50%, #eddd53 100%)";

export const Vertical = meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="row" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Viewport style={{ height: 900 }}>
          <View $height="4000px" $width="1000px" $bg={gradient} />
        </ScrollArea.Viewport>

        <ScrollArea.Bar orientation="vertical" />
      </Flex>
    </ScrollArea>
  ),
});

export const Horizontal = meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="column" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Viewport style={{ width: 900, height: 300 }}>
          <View $width="4000px" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>

        <ScrollArea.Bar orientation="horizontal" />
      </Flex>
    </ScrollArea>
  ),
});

export const HorizontalAbove = meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="column" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Bar orientation="horizontal" />
        <ScrollArea.Viewport style={{ width: 900, height: 300 }}>
          <View $width="4000px" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
      </Flex>
    </ScrollArea>
  ),
});

export const AlwaysShowBar = meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="column" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Viewport style={{ width: 900, height: 300 }}>
          <View $width="100%" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
        <ScrollArea.Bar orientation="horizontal" show="always" />
      </Flex>
    </ScrollArea>
  ),
});

export const ReserveSpace = meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="column" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Viewport style={{ width: 900, height: 300 }}>
          <View $width="100%" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
        <ScrollArea.Bar orientation="horizontal" reserveSpace />
      </Flex>
    </ScrollArea>
  ),
});
