import React from "react";
import preview from "#.storybook/preview";
import { Card, Flex, Grid, Heading, Text, View } from "../components";

/** Live examples for the Style Props docs page (StyleProps.mdx). */
const meta = preview.meta({
  title: "Foundations/Style Props",
  // The MDX page is this file's docs page.
  tags: ["!autodocs"],
  parameters: { layout: "padded" },
});

/** Spacing props take a step from the spacing scale, or any CSS length. */
export const Spacing = meta.story({
  render: () => (
    <Flex $gap="4" $align="start" $wrap="wrap">
      <View $p="2" $bg="accent-clr-subtle">
        <Text $size="3">$p="2"</Text>
      </View>
      <View $p="5" $bg="accent-clr-subtle">
        <Text $size="3">$p="5"</Text>
      </View>
      <View $px="6" $py="2" $bg="accent-clr-subtle">
        <Text $size="3">$px="6" $py="2"</Text>
      </View>
      <View $p="10px" $mt="6" $bg="accent-clr-subtle">
        <Text $size="3">$p="10px" $mt="6"</Text>
      </View>
    </Flex>
  ),
});

/** Color props take a token name, or any CSS color. */
export const Colors = meta.story({
  render: () => (
    <Flex $direction="column" $gap="2">
      <View $p="3" $bg="background-clr-subtle">
        <Text $size="3">$bg="background-clr-subtle"</Text>
      </View>
      <View $p="3" $bg="accent-clr-fill">
        <Text $size="3" $color="text-clr-on-accent">
          $bg="accent-clr-fill", $color="text-clr-on-accent"
        </Text>
      </View>
      <View $p="3" $bg="error-clr-subtle">
        <Text $size="3" $color="error-clr-subtle-text">
          $bg="error-clr-subtle", $color="error-clr-subtle-text"
        </Text>
      </View>
      <Text $size="3" $color="text-clr-secondary">
        $color="text-clr-secondary"
      </Text>
    </Flex>
  ),
});

/** Typography props on `Text`, `Heading` and `Link`. */
export const Typography = meta.story({
  render: () => (
    <Flex $direction="column" $gap="3">
      <Heading as="h3" $size="6">
        $size="6"
      </Heading>
      <Text $size="4" $weight="bold">
        $size="4" $weight="bold"
      </Text>
      <Text $transform="uppercase" $size="1" $color="text-clr-secondary">
        $transform="uppercase" $size="1"
      </Text>
      <View $width="260px">
        <Text $size="3" $truncate>
          $truncate cuts long text off at the end of one line with an ellipsis
        </Text>
      </View>
      <View $width="260px">
        <Text $size="3" $clamp="2">
          $clamp="2" keeps the first two lines of a long paragraph and cuts off
          the rest, which is handy for card descriptions and previews.
        </Text>
      </View>
    </Flex>
  ),
});

/** Size props take any CSS length. */
export const Sizing = meta.story({
  render: () => (
    <Flex $direction="column" $gap="2">
      <View $width="50%" $p="2" $bg="accent-clr-subtle">
        <Text $size="3">$width="50%"</Text>
      </View>
      <View $maxWidth="320px" $p="2" $bg="accent-clr-subtle">
        <Text $size="3">$maxWidth="320px"</Text>
      </View>
      <View $height="80px" $width="160px" $p="2" $bg="accent-clr-subtle">
        <Text $size="3">$height="80px"</Text>
      </View>
    </Flex>
  ),
});

/** `Flex` lays out its children; flex-item props position one child. */
export const FlexLayout = meta.story({
  name: "Flex",
  render: () => (
    <View $p="3" $bg="background-clr-subtle">
      <Flex $gap="3" $align="center">
        <View $p="3" $bg="accent-clr-subtle">
          <Text $size="3">Fixed</Text>
        </View>
        <View $p="3" $flexGrow="1" $bg="accent-clr-subtle">
          <Text $size="3">$flexGrow="1"</Text>
        </View>
        <View $p="3" $bg="accent-clr-subtle">
          <Text $size="3">Fixed</Text>
        </View>
      </Flex>
    </View>
  ),
});

/** `Grid`'s `$columns` takes a column count (1–9), or any template. */
export const GridLayout = meta.story({
  name: "Grid",
  render: () => (
    <Flex $direction="column" $gap="4">
      <Grid $columns="3" $gap="3">
        {["One", "Two", "Three", "Four", "Five"].map((label) => (
          <View key={label} $p="3" $bg="accent-clr-subtle">
            <Text $size="3">{label}</Text>
          </View>
        ))}
      </Grid>
      <Grid $columns="200px 1fr" $gap="3">
        <View $p="3" $bg="accent-clr-subtle">
          <Text $size="3">200px</Text>
        </View>
        <View $p="3" $bg="accent-clr-subtle">
          <Text $size="3">1fr</Text>
        </View>
        <View $p="3" $gridColumn="1 / -1" $bg="accent-clr-subtle">
          <Text $size="3">$gridColumn="1 / -1"</Text>
        </View>
      </Grid>
    </Flex>
  ),
});

/** Style props on `Card`: it takes the same layout props as `View`. */
export const OnACard = meta.story({
  name: "On a Card",
  render: () => (
    <Card $maxWidth="360px" $mt="2">
      <Card.Header>
        <Card.Title>$maxWidth="360px" $mt="2"</Card.Title>
      </Card.Header>
      <Card.Panel>
        <Text $size="3">
          Cards accept layout, display and background props.
        </Text>
      </Card.Panel>
    </Card>
  ),
});
