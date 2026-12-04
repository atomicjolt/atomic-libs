import React, { useState } from "react";
import { styled } from "storybook/theming/emotion";
import { defaultTheme } from "../../packages/atomic-elements/src/styles";
import { toCssValue } from "../../packages/atomic-elements/src/styles/theme/theme";
import {
  deprecatedColors,
  semanticColors,
} from "../../packages/atomic-elements/src/styles/theme/semantic";
import { CollapsibleSection } from "./CollapsibleSection";

/*
 * Tables for the Design Tokens docs page. Rows come straight from the theme
 * source objects, so the page can't drift from the library. Values are
 * resolved in JS (rather than read from the page's CSS variables) so both
 * light and dark show at once, whatever the toolbar's color scheme is.
 */

type Tokens = Record<string, string>;
type Scheme = "light" | "dark";

const ALIAS = /{([^}:]+)(?::([^}]+))?}/g;

/** Every token's value as written, per scheme, as the browser sees it:
 * dark layers its overrides on top of shared + light. */
const schemeValues: Record<Scheme, Tokens> = {
  light: {
    ...defaultTheme.variables,
    ...defaultTheme.colorSchemes.light.variables,
  },
  dark: {
    ...defaultTheme.variables,
    ...defaultTheme.colorSchemes.light.variables,
    ...defaultTheme.colorSchemes.dark.variables,
  },
};

/** Follows `{name}` aliases down to a literal value. */
function resolve(value: string, scheme: Scheme, seen = new Set<string>()) {
  return value.replace(ALIAS, (_, name: string, fallback?: string) => {
    const next = schemeValues[scheme][name];
    if (next === undefined || seen.has(name))
      return fallback ?? `var(--${name})`;
    return resolve(next, scheme, new Set(seen).add(name));
  });
}

/** Deprecated name → its replacement: the semantic token that references it. */
const replacements: Tokens = Object.fromEntries(
  Object.keys(deprecatedColors).map((old) => [
    old,
    Object.entries(semanticColors).find(([, v]) => v === `{${old}}`)?.[0] ?? "",
  ])
);

const CHECKERBOARD = "conic-gradient(#ccc 25%, #fff 0 50%, #ccc 0 75%, #fff 0)";

const COLOR = /^(hsla?|rgba?|#|transparent$)/;

function Preview({ name, value }: { name: string; value: string }) {
  if (COLOR.test(value)) {
    // Layer the color over the checkerboard, so translucent colors read.
    return (
      <Swatch
        style={{
          backgroundImage: `linear-gradient(${value}, ${value}), ${CHECKERBOARD}`,
        }}
      />
    );
  }
  if (name.includes("shadow") && value !== "none") {
    return <ShadowBox style={{ boxShadow: value }} />;
  }
  if (/^(space|icon-size)-/.test(name)) {
    return (
      <Bar
        style={{ width: value, height: name.startsWith("icon") ? value : 8 }}
      />
    );
  }
  if (/radius$/.test(name)) {
    return <RadiusBox style={{ borderRadius: value }} />;
  }
  if (name.startsWith("font-size-")) {
    return <span style={{ fontSize: value, lineHeight: 1 }}>Aa</span>;
  }
  if (name.startsWith("font-weight-")) {
    return <span style={{ fontWeight: Number(value) }}>Aa</span>;
  }
  return null;
}

function Resolved({ name, value }: { name: string; value: string }) {
  return (
    <ResolvedCell>
      <Preview name={name} value={value} />
      <code>{value}</code>
    </ResolvedCell>
  );
}

function CopyName({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  const text = `var(--${name})`;
  return (
    <CopyButton
      type="button"
      title={`Copy ${text}`}
      onClick={() => {
        navigator.clipboard?.writeText(text).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
    >
      <code>--{name}</code>
      <CopyHint aria-live="polite">{copied ? "Copied" : ""}</CopyHint>
    </CopyButton>
  );
}

interface TokenTableProps {
  /** Token name → default value, as written in the theme source. */
  tokens: Tokens;
}

/** A table of tokens: CSS variable, default value, and resolved values. */
export function TokenTable({ tokens }: TokenTableProps) {
  const rows = Object.entries(tokens).map(([name, raw]) => ({
    name,
    // The value as the theme writes it: an alias becomes var(--name).
    written: toCssValue(raw),
    light: resolve(schemeValues.light[name] ?? raw, "light"),
    dark: resolve(schemeValues.dark[name] ?? raw, "dark"),
    // In dark, a token may be overridden directly rather than via an alias.
    darkWritten:
      schemeValues.dark[name] !== schemeValues.light[name]
        ? toCssValue(schemeValues.dark[name])
        : undefined,
  }));

  const hasDark = rows.some((row) => row.light !== row.dark);
  const isLiteral = rows.every((row) => row.written === row.light);

  return (
    <Table>
      <thead>
        <tr>
          <th>CSS variable</th>
          {!isLiteral && <th>Default value</th>}
          <th>{hasDark ? "Light" : "Resolves to"}</th>
          {hasDark && <th>Dark</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.name}>
            <td>
              <CopyName name={row.name} />
              {row.name in replacements && (
                <Deprecated>
                  Deprecated
                  {replacements[row.name] && (
                    <>
                      : use <code>--{replacements[row.name]}</code>
                    </>
                  )}
                </Deprecated>
              )}
            </td>
            {!isLiteral && (
              <td>
                <code>{row.written}</code>
                {row.darkWritten && (
                  <DarkOverride>
                    dark: <code>{row.darkWritten}</code>
                  </DarkOverride>
                )}
              </td>
            )}
            <td>
              <Resolved name={row.name} value={row.light} />
            </td>
            {hasDark && (
              <td>
                {row.dark === row.light ? (
                  <Same>same</Same>
                ) : (
                  <Resolved name={row.name} value={row.dark} />
                )}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

interface TokenGroupsProps {
  /** Token groups keyed by name, e.g. the exports of `theme/component.ts`. */
  groups: Record<string, Tokens>;
}

/** One collapsible table per group, for long lists such as component tokens. */
export function TokenGroups({ groups }: TokenGroupsProps) {
  return (
    <>
      {Object.entries(groups).map(([group, tokens]) => (
        <CollapsibleSection
          key={group}
          title={group.charAt(0).toUpperCase() + group.slice(1)}
          count={Object.keys(tokens).length}
        >
          <TokenTable tokens={tokens} />
        </CollapsibleSection>
      ))}
    </>
  );
}

/* Styles: Storybook's docs theme, so the tables match light and dark UI. */

const Table = styled.table(({ theme }) => ({
  width: "100%",
  borderCollapse: "collapse",
  margin: "16px 0 32px",
  fontSize: theme.typography.size.s2,
  color: theme.color.defaultText,

  "th, td": {
    textAlign: "left",
    verticalAlign: "top",
    padding: "10px 12px",
    borderBottom: `1px solid ${theme.appBorderColor}`,
  },
  th: {
    color: theme.textMutedColor,
    fontWeight: theme.typography.weight.bold,
    fontSize: theme.typography.size.s1,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  "tr:hover td": { background: theme.background.hoverable },
  code: {
    fontSize: theme.typography.size.s1,
    wordBreak: "break-word",
  },
}));

const CopyButton = styled.button(({ theme }) => ({
  all: "unset",
  cursor: "copy",
  display: "inline-flex",
  gap: 8,
  alignItems: "baseline",
  code: {
    color: theme.color.secondary,
    fontWeight: theme.typography.weight.bold,
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.color.secondary}`,
    outlineOffset: 2,
  },
}));

const CopyHint = styled.span(({ theme }) => ({
  color: theme.textMutedColor,
  fontSize: theme.typography.size.s1,
}));

const Deprecated = styled.div(({ theme }) => ({
  marginTop: 4,
  color: theme.color.warningText,
  fontSize: theme.typography.size.s1,
}));

const DarkOverride = styled.div(({ theme }) => ({
  marginTop: 4,
  color: theme.textMutedColor,
}));

const Same = styled.span(({ theme }) => ({
  color: theme.textMutedColor,
  fontSize: theme.typography.size.s1,
}));

const ResolvedCell = styled.div({
  display: "flex",
  alignItems: "center",
  gap: 10,
  flexWrap: "wrap",
});

const Swatch = styled.span(({ theme }) => ({
  flexShrink: 0,
  width: 28,
  height: 28,
  borderRadius: 4,
  border: `1px solid ${theme.appBorderColor}`,
  backgroundSize: "auto, 8px 8px",
}));

const ShadowBox = styled.span({
  flexShrink: 0,
  width: 40,
  height: 28,
  borderRadius: 4,
  background: "#fff",
});

const Bar = styled.span(({ theme }) => ({
  flexShrink: 0,
  minWidth: 1,
  background: theme.color.secondary,
  borderRadius: 2,
}));

const RadiusBox = styled.span(({ theme }) => ({
  flexShrink: 0,
  width: 28,
  height: 28,
  border: `2px solid ${theme.color.secondary}`,
}));
