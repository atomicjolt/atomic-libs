import React, { useMemo, useState } from "react";
import preview from "#.storybook/preview";
import { expect } from "storybook/test";
import { createTheme, defaultTheme } from "../styles/theme";
import { palette } from "../styles/theme/palette";
import { spacing } from "../styles/theme/foundations";
import { Button, Flex, Grid, Heading, Text, View } from "../components";
import { SampleScreen } from "../../../../.storybook/utils/SampleScreen";
import { schemeStyle } from "../../../../.storybook/utils/schemeStyle";

const FONTS = {
  Lato: '"Lato", sans-serif',
  "System UI": "system-ui, sans-serif",
  // The OS's rounded system font (SF Pro Rounded on Apple platforms).
  Rounded: 'ui-rounded, "Arial Rounded MT Bold", sans-serif',
  Georgia: "Georgia, serif",
  Monospace: "ui-monospace, monospace",
} as const;

/** The hues the default primary and neutral scales are built around. */
const DEFAULT_PRIMARY_HUE = 189;
const DEFAULT_NEUTRAL_HUE = 220;
const DEFAULT_RADIUS = 5;

interface PlaygroundArgs {
  /** Hue of the accent color, 0–360. Rotates the whole `primary` scale. */
  primaryHue: number;
  /** Hue that tints the grays, 0–360. Rotates the whole `neutral` scale. */
  neutralHue: number;
  /** Corner radius in px (`radius`). */
  radius: number;
  /** Font family (`font-family`). */
  font: keyof typeof FONTS;
  /** Multiplies every spacing step (`space-1`…`space-9`). */
  spacingScale: number;
}

const HSL = /^hsl\((\d+), (\d+%), (\d+%)\)$/;

/** Every shade of a palette scale, with its hue rotated by `delta`. */
function rotateScale(scale: "primary" | "neutral", delta: number) {
  if (delta === 0) return {};
  return Object.fromEntries(
    Object.entries(palette)
      // A shade with no saturation (white) looks the same at any hue.
      .filter(
        ([name, value]) => name.startsWith(scale) && !value.includes(" 0%,")
      )
      .map(([name, value]) => {
        const [, hue, saturation, lightness] = value.match(HSL)!;
        const rotated = (((Number(hue) + delta) % 360) + 360) % 360;
        return [name, `hsl(${rotated}, ${saturation}, ${lightness})`];
      })
  );
}

/** The tokens the playground's settings change, and only those. */
function overridesFor(args: PlaygroundArgs): Record<string, string> {
  const overrides: Record<string, string> = {
    ...rotateScale("primary", args.primaryHue - DEFAULT_PRIMARY_HUE),
    ...rotateScale("neutral", args.neutralHue - DEFAULT_NEUTRAL_HUE),
  };
  if (args.radius !== DEFAULT_RADIUS) overrides.radius = `${args.radius}px`;
  if (FONTS[args.font] !== FONTS.Lato) {
    overrides["font-family"] = FONTS[args.font];
  }
  if (args.spacingScale !== 1) {
    for (const [name, value] of Object.entries(spacing)) {
      const px = parseFloat(value);
      if (px) overrides[name] = `${Math.round(px * args.spacingScale)}px`;
    }
  }
  return overrides;
}

function themeCode(overrides: Record<string, string>) {
  const lines = Object.entries(overrides).map(
    ([name, value]) => `    ${JSON.stringify(name)}: ${JSON.stringify(value)},`
  );
  return [
    `import { createTheme, defaultTheme } from "@atomicjolt/atomic-elements";`,
    ``,
    `export const theme = createTheme({`,
    `  base: defaultTheme,`,
    lines.length
      ? `  variables: {\n${lines.join("\n")}\n  },`
      : `  // Change a control to see its tokens here.`,
    `});`,
  ].join("\n");
}

function ThemeCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <Flex $direction="column" $gap="3">
      <Flex $align="center" $justify="space-between">
        <Heading as="h2" $size="4">
          Your theme
        </Heading>
        <Button
          variant="border"
          onPress={() => {
            navigator.clipboard?.writeText(code).catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? "Copied" : "Copy code"}
        </Button>
      </Flex>
      <Text $size="2" $color="text-clr-secondary">
        Pass it to <code>ElementsProvider</code>:{" "}
        <code>{"<ElementsProvider theme={theme}>"}</code>. The palette overrides
        apply to light and dark, so both schemes follow.
      </Text>
      <pre
        data-testid="theme-code"
        style={{
          margin: 0,
          padding: "var(--space-4)",
          overflow: "auto",
          background: "var(--background-clr-subtle)",
          border: "var(--border)",
          borderRadius: "var(--radius)",
          fontSize: "var(--font-size-1)",
          lineHeight: "var(--line-height-1)",
          fontFamily: "ui-monospace, monospace",
        }}
      >
        {code}
      </pre>
    </Flex>
  );
}

function Playground({
  args,
  scheme,
}: {
  args: PlaygroundArgs;
  scheme: string;
}) {
  const overrides = useMemo(() => overridesFor(args), [args]);
  const theme = useMemo(
    () => createTheme({ base: defaultTheme, variables: overrides }),
    [overrides]
  );

  return (
    <View $p="5" style={schemeStyle(theme, scheme)}>
      <Grid
        $columns="repeat(auto-fit, minmax(360px, 1fr))"
        $gap="6"
        $align="start"
      >
        <SampleScreen />
        <ThemeCode code={themeCode(overrides)} />
      </Grid>
    </View>
  );
}

const meta = preview.meta({
  title: "Theming/Theme Playground",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Try out a theme: change the controls and the sample screen updates, with the `createTheme` code for it to copy. The accent and gray controls rotate the hue of the whole `primary` and `neutral` palette scales, so every semantic color built on them (buttons, links, focus rings, info banners, surfaces) follows, in both color schemes. Use the **Color scheme** toolbar button to check dark.",
      },
    },
  },
  argTypes: {
    primaryHue: {
      name: "Accent hue",
      control: { type: "range", min: 0, max: 359, step: 1 },
    },
    neutralHue: {
      name: "Gray hue",
      control: { type: "range", min: 0, max: 359, step: 1 },
    },
    radius: {
      name: "Corner radius",
      control: { type: "range", min: 0, max: 24, step: 1 },
    },
    font: {
      name: "Font",
      control: "select",
      options: Object.keys(FONTS),
    },
    spacingScale: {
      name: "Spacing scale",
      control: { type: "range", min: 0.75, max: 1.5, step: 0.05 },
    },
  },
  args: {
    primaryHue: DEFAULT_PRIMARY_HUE,
    neutralHue: DEFAULT_NEUTRAL_HUE,
    radius: DEFAULT_RADIUS,
    font: "Lato",
    spacingScale: 1,
  },
  render: (args, context) => (
    <Playground
      args={args as PlaygroundArgs}
      scheme={context.globals.colorScheme ?? "light"}
    />
  ),
});

/** The default theme: change a control to start. */
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("theme-code")).toHaveTextContent(
      "Change a control"
    );
  },
});

/** Navy accent, cool grays, square-ish corners and the system font: quiet
 * and businesslike. */
export const Corporate = meta.story({
  args: { primaryHue: 215, neutralHue: 215, radius: 2, font: "System UI" },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"primary500": "hsl(215, 94%, 43%)"');
    await expect(code).toHaveTextContent('"radius": "2px"');
    await expect(code).toHaveTextContent(
      '"font-family": "system-ui, sans-serif"'
    );
  },
});

/** Pink accent, very round corners, a rounded font and roomy spacing. */
export const Bubbly = meta.story({
  args: {
    primaryHue: 320,
    neutralHue: 300,
    radius: 16,
    font: "Rounded",
    spacingScale: 1.15,
  },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"primary500": "hsl(320, 94%, 43%)"');
    await expect(code).toHaveTextContent('"radius": "16px"');
    await expect(code).toHaveTextContent('"space-4": "18px"');
  },
});

/** Deep red accent, warm paper grays, a serif font, square corners and
 * generous spacing, like a magazine. A red accent sits close to the error
 * color, so buttons and errors look alike: fine for a demo, worth a second
 * thought in an app. */
export const Editorial = meta.story({
  args: {
    primaryHue: 355,
    neutralHue: 35,
    radius: 0,
    font: "Georgia",
    spacingScale: 1.25,
  },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"neutral900": "hsl(36, 39%, 11%)"');
    await expect(code).not.toHaveTextContent('"neutral50"');
    await expect(code).toHaveTextContent('"radius": "0px"');
    await expect(code).toHaveTextContent('"font-family": "Georgia, serif"');
    await expect(code).toHaveTextContent('"space-4": "20px"');
  },
});

/** Green accent with olive-tinted grays. */
export const Nature = meta.story({
  args: { primaryHue: 140, neutralHue: 90, radius: 6 },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"primary500": "hsl(140, 94%, 43%)"');
    await expect(code).toHaveTextContent('"neutral900": "hsl(91, 39%, 11%)"');
  },
});

/** Mint accent, a monospace font, no rounding and tight spacing, like a
 * developer tool. Try it in dark. */
export const Terminal = meta.story({
  args: { primaryHue: 160, radius: 0, font: "Monospace", spacingScale: 0.85 },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent(
      '"font-family": "ui-monospace, monospace"'
    );
    await expect(code).toHaveTextContent('"space-4": "14px"');
  },
});

/** Orange accent with warm grays and soft corners. */
export const Sunset = meta.story({
  args: { primaryHue: 25, neutralHue: 20, radius: 10 },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"primary500": "hsl(25, 94%, 43%)"');
    await expect(code).toHaveTextContent('"radius": "10px"');
  },
});
