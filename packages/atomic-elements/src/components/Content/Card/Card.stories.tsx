import preview from "#.storybook/preview";
import { card } from "@styles/theme/component";
import { Divider } from "../Divider";
import { Text } from "../../Typography/Text";
import { IconButton } from "@components/Buttons/IconButton";
import { Flex } from "@components/Layout/Flex";
import { Card } from ".";

const meta = preview.meta({
  title: "Content/Card",
  component: Card,
  parameters: {
    cssprops: { card },
  },
  argTypes: {
    $bg: {
      table: { defaultValue: { summary: '"var(--card-bg-clr)"' } },
    },
    $p: {
      table: { defaultValue: { summary: '"var(--card-padding)"' } },
    },
  },
  subcomponents: {
    "Card.Header": Card.Header,
    "Card.Title": Card.Title,
    "Card.Panel": Card.Panel,
    "Card.Columns": Card.Columns,
    "Card.Stack": Card.Stack,
    "Card.Grid": Card.Grid,
  },
});

export const Primary = meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
      </Card.Header>
      <Card.Panel>
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>
    </Card>
  ),
});

export const WithColumns = meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
      </Card.Header>
      <Card.Columns>
        <Card.Panel>
          <Text $size="3">Column 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Column 2</Text>
        </Card.Panel>
      </Card.Columns>
    </Card>
  ),
});

export const WithStack = meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
      </Card.Header>
      <Card.Stack>
        <Card.Panel>
          <Text $size="3">Stack 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Stack 2</Text>
        </Card.Panel>
      </Card.Stack>
    </Card>
  ),
});

export const WithGrid = meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
      </Card.Header>
      <Card.Grid $columns="2" $rows="2">
        <Card.Panel>
          <Text $size="3">Panel 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Panel 2</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Panel 3</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Panel 4</Text>
        </Card.Panel>
      </Card.Grid>
    </Card>
  ),
});

export const WithDivider = meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Panel>
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>
      <Divider />
      <Card.Panel>
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>
    </Card>
  ),
});

export const WithActions = meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header $justify="space-between">
        <Card.Title>Card Title</Card.Title>
        <Flex $gap="2">
          <IconButton icon="add" aria-label="Add" />
          <IconButton icon="delete" aria-label="Delete" />
        </Flex>
      </Card.Header>
      <Card.Panel>
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>
    </Card>
  ),
});
