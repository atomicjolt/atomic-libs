/**
 * Writes reference data into Storybook's MDX pages as plain markdown, so
 * people and AI agents (through the Storybook MCP server, which reads the MDX
 * source rather than the rendered page) see the same tables.
 *
 * - Design tokens: fills the marked regions of DesignTokens.mdx from the theme
 *   source (`styles/theme/*`).
 * - Icon names: writes IconNames.mdx from the icon name types
 *   (`types/icons.ts`).
 *
 * Usage:
 *   npm run storybook:generate            # write the files
 *   npm run storybook:generate -- --check # fail if a file is out of date (CI)
 *
 * A region in an MDX file looks like this; everything between the two
 * comments is replaced:
 *
 *   {/* generated:tokens semanticColors *\/}
 *   ...
 *   {/* /generated *\/}
 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import * as prettier from "prettier";
import { defaultTheme } from "../packages/atomic-elements/src/styles/theme";
import { toCssValue } from "../packages/atomic-elements/src/styles/theme/theme";
import { palette } from "../packages/atomic-elements/src/styles/theme/palette";
import * as foundations from "../packages/atomic-elements/src/styles/theme/foundations";
import {
  semanticColors,
  deprecatedColors,
  effects,
} from "../packages/atomic-elements/src/styles/theme/semantic";
import * as component from "../packages/atomic-elements/src/styles/theme/component";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const elements = join(root, "packages/atomic-elements/src");
const docsDir = join(elements, "docs");

type Tokens = Record<string, string>;
type Scheme = "light" | "dark";

// ---------------------------------------------------------------------------
// Tokens
// ---------------------------------------------------------------------------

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

const ALIAS = /{([^}:]+)(?::([^}]+))?}/g;

/** Follows `{name}` aliases down to a literal value. */
function resolve(
  value: string,
  scheme: Scheme,
  seen = new Set<string>()
): string {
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

/** Inline code, safe inside a table cell. */
const code = (text: string) => `\`${text.replace(/\|/g, "\\|")}\``;

/**
 * A markdown table of tokens. Literal tokens (palette, most foundations) get
 * one value column; tokens that reference others also get their resolved
 * light and dark values (dark only where it differs).
 */
function tokenTable(tokens: Tokens): string {
  const rows = Object.entries(tokens).map(([name, raw]) => {
    const lightWritten = schemeValues.light[name] ?? raw;
    const darkWritten = schemeValues.dark[name] ?? raw;
    return {
      name,
      written: toCssValue(lightWritten),
      darkWritten:
        darkWritten !== lightWritten ? toCssValue(darkWritten) : undefined,
      light: resolve(lightWritten, "light"),
      dark: resolve(darkWritten, "dark"),
    };
  });

  const hasDark = rows.some((row) => row.light !== row.dark);
  const isLiteral = rows.every(
    (row) => row.written === row.light && !row.darkWritten
  );

  const tokenCell = (name: string) =>
    name in replacements
      ? `${code(`--${name}`)} (deprecated${
          replacements[name] ? `: use ${code(`--${replacements[name]}`)}` : ""
        })`
      : code(`--${name}`);

  if (isLiteral) {
    return [
      "| CSS variable | Value |",
      "| --- | --- |",
      ...rows.map((row) => `| ${tokenCell(row.name)} | ${code(row.light)} |`),
    ].join("\n");
  }

  const header = hasDark
    ? [
        "| CSS variable | Default value | Light | Dark |",
        "| --- | --- | --- | --- |",
      ]
    : ["| CSS variable | Default value | Resolves to |", "| --- | --- | --- |"];

  return [
    ...header,
    ...rows.map((row) => {
      const written = row.darkWritten
        ? `${code(row.written)}<br/>dark: ${code(row.darkWritten)}`
        : code(row.written);
      const cells = [tokenCell(row.name), written, code(row.light)];
      if (hasDark) cells.push(row.dark === row.light ? "same" : code(row.dark));
      return `| ${cells.join(" | ")} |`;
    }),
  ].join("\n");
}

const title = (group: string) => group.charAt(0).toUpperCase() + group.slice(1);

/** Component tokens: one collapsible table per component. */
function componentTokenGroups(): string {
  return Object.entries(component)
    .map(
      ([group, tokens]) =>
        `<CollapsibleSection title="${title(group)}" count={${
          Object.keys(tokens).length
        }}>\n\n${tokenTable(tokens)}\n\n</CollapsibleSection>`
    )
    .join("\n\n");
}

const tokenGroups: Record<string, Tokens> = {
  semanticColors,
  effects,
  deprecatedColors,
  palette,
  ...Object.fromEntries(
    Object.entries(foundations).map(([name, tokens]) => [
      `foundations.${name}`,
      tokens,
    ])
  ),
};

/** The type scale: one row per step, with the three tokens a step sets. */
function typeScaleTable(): string {
  const steps = Object.keys(foundations.fontSize).map((name) =>
    name.replace("font-size-", "")
  );
  return [
    "| Step | `--font-size-<step>` | `--line-height-<step>` | `--letter-spacing-<step>` |",
    "| --- | --- | --- | --- |",
    ...steps.map((step) => {
      const value = (prefix: string) =>
        code(schemeValues.light[`${prefix}-${step}`]);
      return `| ${step} | ${value("font-size")} | ${value(
        "line-height"
      )} | ${value("letter-spacing")} |`;
    }),
  ].join("\n");
}

function tokenRegion(arg: string): string {
  if (arg === "component") return componentTokenGroups();
  if (arg === "typeScale") return typeScaleTable();
  const tokens = tokenGroups[arg];
  if (!tokens) {
    throw new Error(
      `Unknown token group "${arg}". Known: component, typeScale, ${Object.keys(
        tokenGroups
      ).join(", ")}`
    );
  }
  return tokenTable(tokens);
}

// ---------------------------------------------------------------------------
// Icons
// ---------------------------------------------------------------------------

const iconTypes = readFileSync(join(elements, "types/icons.ts"), "utf8");

function iconNames(typeName: string): string[] {
  const body = iconTypes.match(
    new RegExp(`export type ${typeName} =([\\s\\S]*?);`)
  )?.[1];
  if (!body) throw new Error(`Type ${typeName} not found in types/icons.ts`);
  return Array.from(
    new Set(Array.from(body.matchAll(/"([^"]+)"/g), (m) => m[1]))
  ).sort();
}

/** Names wrapped to lines of about 100 characters. */
function wrap(names: string[]): string {
  const lines: string[] = [];
  let line = "";
  for (const name of names) {
    if (line && line.length + name.length + 1 > 100) {
      lines.push(line);
      line = "";
    }
    line = line ? `${line} ${name}` : name;
  }
  if (line) lines.push(line);
  return lines.join("\n");
}

function iconNamesPage(): string {
  const symbols = iconNames("MaterialSymbols");
  const icons = iconNames("MaterialIcons");
  return `{/* Generated by scripts/generate-storybook-docs.ts from types/icons.ts. Don't edit: run \`npm run storybook:generate\`. */}

import { Meta } from "@storybook/addon-docs/blocks";

<Meta title="Foundations/Icon Names" />

# Icon Names

Every icon name the library's types accept, as plain text. To browse them visually, see
[Icons](?path=/docs/elements-foundations-icons--overview).

| Set | Use it with |
| --- | --- |
| [Material Symbols](#material-symbols) | \`<MaterialSymbol symbol="name" />\` |
| [Material Icons](#material-icons) | \`<MaterialIcon icon="name" />\`, and the \`icon\` prop of \`IconButton\`, \`Banner.Icon\` and other components |

The sets mostly overlap, but not entirely: check the one your component uses.

## Material Symbols

${symbols.length} names.

\`\`\`text
${wrap(symbols)}
\`\`\`

## Material Icons

${icons.length} names.

\`\`\`text
${wrap(icons)}
\`\`\`
`;
}

// ---------------------------------------------------------------------------
// Regions and files
// ---------------------------------------------------------------------------

const REGION =
  /(\{\/\* generated:(\w+) ([\w.]+) \*\/\})[\s\S]*?(\{\/\* \/generated \*\/\})/g;

const regionGenerators: Record<string, (arg: string) => string> = {
  tokens: tokenRegion,
};

/** Replaces the content of every generated region in an MDX file. */
function fillRegions(source: string): string {
  return source.replace(
    REGION,
    (_, open: string, kind: string, arg: string, close: string) => {
      const generate = regionGenerators[kind];
      if (!generate) throw new Error(`Unknown generated region kind "${kind}"`);
      return `${open}\n\n${generate(arg)}\n\n${close}`;
    }
  );
}

const outputs: { path: string; content: () => string }[] = [
  {
    path: join(docsDir, "DesignTokens.mdx"),
    content: () =>
      fillRegions(readFileSync(join(docsDir, "DesignTokens.mdx"), "utf8")),
  },
  { path: join(docsDir, "IconNames.mdx"), content: iconNamesPage },
];

/**
 * Formats with the repo's Prettier config, so formatting a generated file
 * doesn't make it differ from the generator's output. Files in
 * .prettierignore (the MDX pages, whose tables Prettier would pad) are left
 * as generated.
 */
async function format(path: string, content: string): Promise<string> {
  const { ignored } = await prettier.getFileInfo(path, {
    ignorePath: join(root, ".prettierignore"),
  });
  if (ignored) return content;
  const config = await prettier.resolveConfig(path);
  return prettier.format(content, { ...config, filepath: path });
}

async function main() {
  const check = process.argv.includes("--check");
  const stale: string[] = [];

  for (const output of outputs) {
    const next = await format(output.path, output.content());
    const current = existsSync(output.path)
      ? readFileSync(output.path, "utf8")
      : undefined;
    if (current === next) continue;
    const name = relative(root, output.path);
    if (check) {
      stale.push(name);
    } else {
      writeFileSync(output.path, next);
      console.log(`Wrote ${name}`);
    }
  }

  if (stale.length) {
    console.error(
      `These generated Storybook docs are out of date:\n${stale
        .map((s) => `  ${s}`)
        .join("\n")}\nRun \`npm run storybook:generate\` and commit the result.`
    );
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
