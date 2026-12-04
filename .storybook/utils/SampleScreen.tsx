import React from "react";
import {
  Banner,
  Button,
  Card,
  CheckBox,
  Chip,
  Divider,
  Flex,
  Heading,
  IconButton,
  Link,
  Text,
  TextInput,
  ToggleSwitch,
} from "../../packages/atomic-elements/src";

/**
 * A small, realistic screen that exercises most tokens: surfaces, text,
 * borders, accent and status colors, radius, spacing and type. Used by the
 * Theme Playground and Light & Dark pages to show what a theme looks like.
 */
export function SampleScreen() {
  return (
    <Flex $direction="column" $gap="4">
      <Flex $direction="column" $gap="1">
        <Heading as="h2" $size="6">
          Biology 101
        </Heading>
        <Text $size="2" $color="text-clr-secondary">
          Fall term · 12 sections · <Link href="#">View roster</Link>
        </Text>
      </Flex>

      <Banner variant="info">
        <Banner.Icon icon="info" />
        <Banner.Content>
          Changes apply to every section of this course.
        </Banner.Content>
      </Banner>

      <Card>
        <Card.Header>
          <Card.Title>Course settings</Card.Title>
          <IconButton icon="more_vert" aria-label="More options" />
        </Card.Header>
        <Card.Panel>
          <Flex $direction="column" $gap="4">
            <TextInput
              label="Course name"
              defaultValue="Biology 101"
              message="Shown to students in their course list."
            />
            <TextInput
              label="Course code"
              defaultValue="BIO 101"
              isInvalid
              error="That code is already used by another course."
            />
            <Flex $gap="2" $wrap="wrap">
              <Chip>Published</Chip>
              <Chip variant="success">Grades synced</Chip>
              <Chip variant="warning">2 drafts</Chip>
            </Flex>
            <Divider />
            <CheckBox defaultSelected>Allow late submissions</CheckBox>
            <CheckBox>Hide grades until posted</CheckBox>
            <ToggleSwitch defaultSelected>
              Email students when grades post
            </ToggleSwitch>
          </Flex>
        </Card.Panel>
        <Card.Footer>
          <Button variant="secondary">Cancel</Button>
          <Button variant="primary">Save changes</Button>
        </Card.Footer>
      </Card>

      <Flex $direction="column" $gap="2">
        <Banner variant="success">
          <Banner.Icon icon="check_circle" />
          <Banner.Content>Grades posted for Section 3.</Banner.Content>
        </Banner>
        <Banner variant="warning">
          <Banner.Icon icon="warning" />
          <Banner.Content>2 assignments have no due date.</Banner.Content>
        </Banner>
        <Banner variant="error">
          <Banner.Icon icon="error" />
          <Banner.Content>Roster sync failed. Try again later.</Banner.Content>
        </Banner>
      </Flex>

      <Flex $gap="2" $wrap="wrap">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="border">Border</Button>
        <Button variant="success">Success</Button>
        <Button variant="error">Error</Button>
        <Button variant="link">Link</Button>
        <Button variant="primary" isDisabled>
          Disabled
        </Button>
      </Flex>
    </Flex>
  );
}
