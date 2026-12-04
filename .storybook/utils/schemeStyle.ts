import type React from "react";
import type { Theme } from "../../packages/atomic-elements/src/styles/theme";
import { toCssValue } from "../../packages/atomic-elements/src/styles/theme/theme";

/**
 * Inline styles that apply one color scheme of a theme to an element and
 * everything inside it: every token as a custom property, plus the scheme's
 * background, text color and `color-scheme`.
 *
 * Inline custom properties beat the theme's (which live on `:root` and
 * `[data-color-scheme]`), so this shows a scheme or a whole theme in one part
 * of the page, whatever the page's own scheme is. Used to show light and
 * dark side by side, and to preview a theme without replacing the page's.
 *
 * Overlays (popovers, menus, modals) render in a portal outside the element,
 * so they keep the page's theme.
 */
export function schemeStyle(theme: Theme, scheme: string): React.CSSProperties {
  const values = {
    ...theme.variables,
    ...theme.colorSchemes.light.variables,
    ...(theme.colorSchemes[scheme]?.variables ?? {}),
  };

  const properties = Object.fromEntries(
    Object.entries(values).map(([name, value]) => [
      `--${name}`,
      toCssValue(value),
    ])
  );

  return {
    ...properties,
    colorScheme: theme.colorSchemes[scheme]?.mode ?? "light",
    background: "var(--background-clr)",
    color: "var(--text-clr)",
    fontFamily: "var(--font-family)",
  } as React.CSSProperties;
}
