import { Meta, StoryObj } from "@storybook/react-vite";
import { card } from "@styles/theme/component";
import { Divider } from "../Divider";
import { Text } from "../../Typography/Text";
import { IconButton } from "@components/Buttons/IconButton";
import { Flex } from "@components/Layout/Flex";
import { Card } from ".";

export default {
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
} as Meta<typeof Card>;

type Story = StoryObj<typeof Card>;

export const Primary: Story = {
  args: {
    children: [
      <Card.Header key="header">
        <Card.Title>Card Title</Card.Title>
      </Card.Header>,
      <Card.Panel key="panel">
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>,
    ],
  },
};

export const WithColumns: Story = {
  args: {
    children: [
      <Card.Header key="header">
        <Card.Title>Card Title</Card.Title>
      </Card.Header>,
      <Card.Columns key="columns">
        <Card.Panel>
          <Text $size="3">Column 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Column 2</Text>
        </Card.Panel>
      </Card.Columns>,
    ],
  },
};

export const WithStack: Story = {
  args: {
    children: [
      <Card.Header key="header">
        <Card.Title>Card Title</Card.Title>
      </Card.Header>,
      <Card.Stack key="stack">
        <Card.Panel>
          <Text $size="3">Stack 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Stack 2</Text>
        </Card.Panel>
      </Card.Stack>,
    ],
  },
};

export const WithGrid: Story = {
  args: {
    children: [
      <Card.Header key="header">
        <Card.Title>Card Title</Card.Title>
      </Card.Header>,
      <Card.Grid key="grid" $columns="2" $rows="2">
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
      </Card.Grid>,
    ],
  },
};

export const WithDivider: Story = {
  args: {
    ...Primary.args,
    children: [
      <Card.Panel key="panel1">
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>,
      <Divider key="divider" />,
      <Card.Panel key="panel2">
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>,
    ],
  },
};

/** `variant="raised"` gives the card a raised background and a shadow, for a
 * card floating above the page. It doesn't change the padding: set `$p` for
 * roomier padding when the content sits directly in the card, without panels. */
export const Raised: Story = {
  args: {
    variant: "raised",
    $p: "4",
    $width: "320px",
    children: [
      <Card.Title key="title">Card Title</Card.Title>,
      <Text key="text" $size="2" $color="text-clr-secondary" $mt="1">
        Content sits directly in a raised card, with no panels.
      </Text>,
    ],
  },
};

export const WithActions: Story = {
  args: {
    ...Primary.args,
    children: [
      <Card.Header key="header" $justify="space-between">
        <Card.Title>Card Title</Card.Title>
        <Flex $gap="2">
          <IconButton icon="add" aria-label="Add" />
          <IconButton icon="delete" aria-label="Delete" />
        </Flex>
      </Card.Header>,
      <Card.Panel key="panel">
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>,
    ],
  },
};
