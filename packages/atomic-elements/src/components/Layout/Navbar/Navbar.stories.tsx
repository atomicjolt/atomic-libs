import preview from "#.storybook/preview";
import { Button } from "@components/Buttons/Button";
import { IconButton } from "@components/Buttons/IconButton";
import { Flex } from "@components/Layout/Flex";
import { FlexArgTypes, LayoutArgTypes, RenderPropsArgTypes } from "@sb/helpers";
import { Navbar } from ".";

const meta = preview.meta({
  title: "Navigation/Navbar",
  component: Navbar,
  subcomponents: {
    "Navbar.Section": Navbar.Section,
    "Navbar.BackButton": Navbar.BackButton,
    "Navbar.Title": Navbar.Title,
    "Navbar.Subtitle": Navbar.Subtitle,
  },
  argTypes: {
    ...RenderPropsArgTypes,
    ...LayoutArgTypes,
    ...FlexArgTypes,
    $gap: {
      ...FlexArgTypes.$gap,
      table: { defaultValue: { summary: '"1"' } },
    },
  },
});

export const Primary = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <Navbar.Section side="left">
        <Navbar.BackButton />
        <Navbar.Title>Title</Navbar.Title>
      </Navbar.Section>
      <Navbar.Section side="right">
        <Button>Save</Button>
        <IconButton icon="settings" aria-label="Settings" />
      </Navbar.Section>
    </Navbar>
  ),
});

export const WithSubtitle = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <Navbar.Section side="left">
        <Navbar.BackButton />
        <Flex $gap="1" $direction="column">
          <Navbar.Subtitle>Page subtitle</Navbar.Subtitle>
          <Navbar.Title>Page Title</Navbar.Title>
        </Flex>
      </Navbar.Section>
      <Navbar.Section side="right">
        <IconButton icon="more_vert" aria-label="More options" />
      </Navbar.Section>
    </Navbar>
  ),
});

export const SimpleTitle = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <Navbar.Section side="left">
        <Navbar.Title>Dashboard</Navbar.Title>
      </Navbar.Section>
    </Navbar>
  ),
});

export const WithMultipleActions = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <Navbar.Section side="left">
        <Navbar.BackButton />
        <Navbar.Title>Edit Profile</Navbar.Title>
      </Navbar.Section>
      <Navbar.Section side="right">
        <Button variant="outlined">Cancel</Button>
        <Button>Save Changes</Button>
        <IconButton icon="share" aria-label="Share" />
        <IconButton icon="bookmark" aria-label="Bookmark" />
      </Navbar.Section>
    </Navbar>
  ),
});

export const CenteredTitle = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <Navbar.Section side="left">
        <Navbar.BackButton />
      </Navbar.Section>
      <Navbar.Section side="center">
        <Navbar.Title>Centered Title</Navbar.Title>
      </Navbar.Section>
      <Navbar.Section side="right">
        <IconButton icon="search" aria-label="Search" />
      </Navbar.Section>
    </Navbar>
  ),
});

export const NavigationOnly = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <Navbar.Section side="left">
        <Navbar.BackButton />
      </Navbar.Section>
      <Navbar.Section side="right">
        <IconButton icon="close" aria-label="Close" />
      </Navbar.Section>
    </Navbar>
  ),
});

export const WithCustomBackButton = meta.story({
  render: (args) => (
    <Navbar {...args}>
      <Navbar.Section side="left">
        <Navbar.BackButton icon="chevron_left" variant="ghost" />
        <Navbar.Title>Custom Back Icon</Navbar.Title>
      </Navbar.Section>
      <Navbar.Section side="right">
        <Button>Save</Button>
      </Navbar.Section>
    </Navbar>
  ),
});
