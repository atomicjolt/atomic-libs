import React from "react";
import preview from "#.storybook/preview";
import { expect } from "storybook/test";
import { defaultTheme } from "../styles/theme";
import { Flex, Grid, Heading, View } from "../components";
import { SampleScreen } from "../../../../.storybook/utils/SampleScreen";
import { schemeStyle } from "../../../../.storybook/utils/schemeStyle";

function SchemePanel({ scheme }: { scheme: string }) {
  return (
    <View
      $p="5"
      style={schemeStyle(defaultTheme, scheme)}
      data-testid={`${scheme}-panel`}
    >
      <Flex $direction="column" $gap="4">
        <Heading
          as="h2"
          $size="2"
          $transform="uppercase"
          $color="text-clr-secondary"
        >
          {scheme}
        </Heading>
        <SampleScreen />
      </Flex>
    </View>
  );
}

const meta = preview.meta({
  title: "Theming/Light & Dark",
  // Shown on the Color Schemes page, not as its own sidebar entry.
  tags: ["!autodocs", "!dev", "!manifest"],
  parameters: { layout: "fullscreen" },
});

/**
 * The same screen in the light and dark color schemes, side by side
 * (stacked on narrow screens), to review dark mode without switching the
 * toolbar back and forth.
 */
export const SideBySide = meta.story({
  render: () => (
    <Grid $columns="repeat(auto-fit, minmax(420px, 1fr))">
      <SchemePanel scheme="light" />
      <SchemePanel scheme="dark" />
    </Grid>
  ),
  play: async ({ canvas }) => {
    const light = canvas.getByTestId("light-panel");
    const dark = canvas.getByTestId("dark-panel");
    // Each panel resolves the tokens for its own scheme, whatever the
    // toolbar is set to.
    await expect(getComputedStyle(light).colorScheme).toBe("light");
    await expect(getComputedStyle(dark).colorScheme).toBe("dark");
    await expect(getComputedStyle(light).backgroundColor).not.toBe(
      getComputedStyle(dark).backgroundColor
    );
  },
});
