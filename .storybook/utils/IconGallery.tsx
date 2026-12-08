/// <reference types="vite/client" />
import React, { useDeferredValue, useState } from "react";
import { styled } from "storybook/theming/emotion";
import {
  MaterialIcon,
  MaterialSymbol,
} from "../../packages/atomic-elements/src";
import type {
  MaterialIcons,
  MaterialIconVariants,
  MaterialSymbols,
  MaterialSymbolVariants,
} from "../../packages/atomic-elements/src/types";
// The icon names only exist as TypeScript union types; read them from the
// source so the gallery always lists exactly what the types accept.
import materialIconsSource from "../../packages/atomic-elements/src/types/icons/materialIcons.ts?raw";
import materialSymbolsSource from "../../packages/atomic-elements/src/types/icons/materialSymbols.ts?raw";

/** The names in a generated icon name type: one string literal per member. */
function namesOf(source: string): string[] {
  // A Set keeps the React keys unique if a name is ever listed twice.
  const names = new Set(
    Array.from(source.matchAll(/^\s*\| "([^"]+)"/gm), (m) => m[1])
  );
  return Array.from(names).sort();
}

const SETS = {
  symbols: {
    label: "Material Symbols",
    names: namesOf(materialSymbolsSource),
    variants: ["outlined", "rounded", "sharp"],
    snippet: (name: string) => `<MaterialSymbol symbol="${name}" />`,
  },
  icons: {
    label: "Material Icons",
    names: namesOf(materialIconsSource),
    variants: ["default", "outlined", "round", "sharp", "two-tone"],
    snippet: (name: string) => `icon="${name}"`,
  },
} as const;

type SetName = keyof typeof SETS;

/**
 * A searchable grid of every icon name the library's types accept, for the
 * Icons docs page. Click an icon to copy its code. Styled with Storybook's
 * docs theme, so it matches the rest of the docs page.
 */
export function IconGallery() {
  const [setName, setSetName] = useState<SetName>("symbols");
  const [variant, setVariant] = useState<string>("outlined");
  const [filled, setFilled] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  // Keep typing responsive while ~2,000 tiles re-filter.
  const deferredQuery = useDeferredValue(query);

  const set = SETS[setName];
  const terms = deferredQuery.trim().toLowerCase().replace(/\s+/g, "_");
  const matches = terms
    ? set.names.filter((name) => name.includes(terms))
    : set.names;

  const renderIcon = (name: string) =>
    setName === "symbols" ? (
      <MaterialSymbol
        symbol={name as MaterialSymbols}
        variant={variant as MaterialSymbolVariants}
        fill={filled ? 1 : 0}
      />
    ) : (
      <MaterialIcon
        icon={name as MaterialIcons}
        variant={variant as MaterialIconVariants}
      />
    );

  return (
    <Wrapper>
      <Toolbar>
        <Field>
          Search
          <input
            type="search"
            value={query}
            placeholder="e.g. arrow back"
            onChange={(e) => setQuery(e.target.value)}
          />
        </Field>
        <Field>
          Set
          <select
            value={setName}
            onChange={(e) => {
              const next = e.target.value as SetName;
              setSetName(next);
              setVariant(SETS[next].variants[0]);
              setCopied(null);
            }}
          >
            {Object.entries(SETS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field>
          Variant
          <select value={variant} onChange={(e) => setVariant(e.target.value)}>
            {set.variants.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </Field>
        {setName === "symbols" && (
          <Check>
            <input
              type="checkbox"
              checked={filled}
              onChange={(e) => setFilled(e.target.checked)}
            />
            Filled
          </Check>
        )}
      </Toolbar>

      <Status role="status">
        {copied ? (
          <>
            Copied <code>{copied}</code>
          </>
        ) : (
          `${matches.length} of ${set.names.length} icons. Click one to copy its code.`
        )}
      </Status>

      <Tiles>
        {matches.map((name) => (
          <Tile
            key={name}
            type="button"
            aria-label={name}
            title={set.snippet(name)}
            onClick={() => {
              navigator.clipboard?.writeText(set.snippet(name)).catch(() => {});
              setCopied(set.snippet(name));
            }}
          >
            {renderIcon(name)}
            <span>{name}</span>
          </Tile>
        ))}
      </Tiles>
    </Wrapper>
  );
}

/* Styles: Storybook's docs theme, so the gallery matches light and dark UI. */

const Wrapper = styled.div({ margin: "16px 0 40px" });

const Toolbar = styled.div({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "end",
  gap: 16,
  marginBottom: 12,
});

const Field = styled.label(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: 4,
  color: theme.textMutedColor,
  fontSize: theme.typography.size.s1,
  fontWeight: theme.typography.weight.bold,

  "input, select": {
    font: "inherit",
    fontWeight: theme.typography.weight.regular,
    fontSize: theme.typography.size.s2,
    color: theme.color.defaultText,
    background: theme.background.content,
    border: `1px solid ${theme.appBorderColor}`,
    borderRadius: theme.appBorderRadius,
    padding: "6px 10px",
    minWidth: 160,
  },
  input: { minWidth: 240 },
}));

const Check = styled.label(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: 6,
  paddingBottom: 8,
  color: theme.color.defaultText,
  fontSize: theme.typography.size.s2,
}));

const Status = styled.p(({ theme }) => ({
  margin: "0 0 12px",
  color: theme.textMutedColor,
  fontSize: theme.typography.size.s2,
}));

const Tiles = styled.div({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(112px, 1fr))",
  gap: 8,
});

const Tile = styled.button(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: 8,
  padding: "12px 4px",
  border: `1px solid ${theme.appBorderColor}`,
  borderRadius: theme.appBorderRadius,
  background: theme.background.content,
  color: theme.color.defaultText,
  cursor: "copy",
  font: "inherit",

  span: {
    maxWidth: "100%",
    overflowWrap: "anywhere",
    fontSize: theme.typography.size.s1,
    color: theme.textMutedColor,
  },
  "&:hover": { background: theme.background.hoverable },
  "&:focus-visible": {
    outline: `2px solid ${theme.color.secondary}`,
    outlineOffset: 2,
  },
}));
