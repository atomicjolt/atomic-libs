import { mkdtempSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, test } from "vitest";
import {
  collapseIconUnion,
  createDeprecationLookup,
  createDocgenCleaner,
  createDocgenProvider,
  readUnionMembers,
} from "./cleanDocgen.mjs";

let dir: string;
const file = (name: string, content: string) => {
  writeFileSync(join(dir, name), content);
  return join(dir, name);
};
const enumOf = (...values: string[]) => ({
  name: "enum",
  raw: values.join(" | "),
  value: values.map((value) => ({ value })),
});

let iconTypes: { name: string; file: string }[];

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), "clean-docgen-"));
  iconTypes = [
    {
      name: "MaterialIcons",
      file: file("icons.ts", 'export type MaterialIcons =\n  | "add"\n  | "home"\n  | "star";\n'),
    },
    {
      name: "MaterialSymbols",
      file: file(
        "symbols.ts",
        'export type MaterialSymbols =\n  | "add"\n  | "home"\n  | "star"\n  | "rocket";\n'
      ),
    },
  ];
  file(
    "Button.types.ts",
    `export interface ButtonProps {
  /** @deprecated Use \`isDisabled\` instead */
  disabled?: boolean;
  /** Disables the button */
  isDisabled?: boolean;
}

export type LinkProps = { href: string } & {
  /** @deprecated */
  "old-target"?: string;
};
`
  );
});

afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe("readUnionMembers", () => {
  test("reads a union's string literals, quoted as docgen quotes them", () => {
    expect([...readUnionMembers(iconTypes[0].file)]).toEqual([
      '"add"',
      '"home"',
      '"star"',
    ]);
  });
});

describe("collapseIconUnion", () => {
  const sets = () =>
    iconTypes
      .map(({ name, file }) => ({ name, members: readUnionMembers(file) }))
      .sort((a, b) => b.members.size - a.members.size);

  test("shows a union of every icon name as the icon type's name", () => {
    const prop = { name: "icon", type: enumOf('"add"', '"home"', '"star"') };
    expect(collapseIconUnion(prop, sets()).type).toEqual(
      enumOf("MaterialIcons")
    );
  });

  test("keeps the union's other members", () => {
    const prop = {
      name: "icon",
      type: enumOf('"add"', '"home"', '"star"', "string & {}"),
    };
    expect(collapseIconUnion(prop, sets()).type).toEqual(
      enumOf("MaterialIcons", "string & {}")
    );
  });

  test("names the larger set alone when it covers the smaller one", () => {
    const prop = {
      name: "icon",
      type: enumOf('"add"', '"home"', '"star"', '"rocket"'),
    };
    expect(collapseIconUnion(prop, sets()).type).toEqual(
      enumOf("MaterialSymbols")
    );
  });

  test("leaves other enums alone, including a few icon names", () => {
    const sizes = { name: "size", type: enumOf('"small"', '"large"') };
    const someIcons = { name: "icon", type: enumOf('"add"', '"home"') };
    expect(collapseIconUnion(sizes, sets())).toBe(sizes);
    expect(collapseIconUnion(someIcons, sets())).toBe(someIcons);
  });
});

describe("createDeprecationLookup", () => {
  test("finds @deprecated on interface and object type members", () => {
    const isDeprecated = createDeprecationLookup(dir);
    const declaredIn = (name: string) => [
      { name, fileName: "Button.types.ts" },
    ];

    expect(
      isDeprecated({ name: "disabled", declarations: declaredIn("ButtonProps") })
    ).toBe(true);
    expect(
      isDeprecated({ name: "isDisabled", declarations: declaredIn("ButtonProps") })
    ).toBe(false);
    expect(
      isDeprecated({ name: "old-target", declarations: declaredIn("LinkProps") })
    ).toBe(true);
    expect(
      isDeprecated({ name: "href", declarations: declaredIn("LinkProps") })
    ).toBe(false);
  });

  test("treats props it can't find the declaration of as not deprecated", () => {
    const isDeprecated = createDeprecationLookup(dir);
    expect(isDeprecated({ name: "disabled" })).toBe(false);
    expect(
      isDeprecated({
        name: "disabled",
        declarations: [{ name: "ButtonProps", fileName: "missing.ts" }],
      })
    ).toBe(false);
  });

  test("rereads a file once it changes", () => {
    const path = file(
      "Changing.ts",
      "export interface P {\n  /** @deprecated */\n  a?: string;\n}\n"
    );
    const isDeprecated = createDeprecationLookup(dir);
    const prop = { name: "a", declarations: [{ name: "P", fileName: path }] };
    expect(isDeprecated(prop)).toBe(true);

    writeFileSync(path, "export interface P {\n  a?: string;\n}\n");
    const later = new Date(Date.now() + 5000);
    utimesSync(path, later, later);
    expect(isDeprecated(prop)).toBe(false);
  });
});

describe("createDocgenCleaner", () => {
  const props = () => ({
    icon: {
      name: "icon",
      type: enumOf('"add"', '"home"', '"star"'),
      declarations: [{ name: "ButtonProps", fileName: "Button.types.ts" }],
    },
    disabled: {
      name: "disabled",
      type: { name: "boolean" },
      declarations: [{ name: "ButtonProps", fileName: "Button.types.ts" }],
    },
    isDisabled: {
      name: "isDisabled",
      type: { name: "boolean" },
      declarations: [{ name: "ButtonProps", fileName: "Button.types.ts" }],
    },
  });

  test("cleans the component's and subcomponents' props, and leaves argTypes alone", () => {
    const clean = createDocgenCleaner({ rootDir: dir, iconTypes });
    const argTypes = { icon: { name: "icon" }, disabled: { name: "disabled" } };
    const payload = {
      name: "Button",
      reactComponentMeta: { displayName: "Button", props: props() },
      argTypes,
      subcomponents: {
        "Button.Icon": { name: "Button.Icon", reactComponentMeta: { props: props() } },
        "Button.Text": { name: "Button.Text" },
      },
    };

    const result = clean(payload);

    for (const meta of [
      result.reactComponentMeta,
      result.subcomponents?.["Button.Icon"].reactComponentMeta,
    ]) {
      expect(Object.keys(meta?.props ?? {})).toEqual(["icon", "isDisabled"]);
      expect(meta?.props?.icon.type).toEqual(enumOf("MaterialIcons"));
    }
    expect(result.reactComponentMeta).toMatchObject({ displayName: "Button" });
    expect(result.subcomponents?.["Button.Text"]).toEqual({ name: "Button.Text" });
    expect(result.argTypes).toBe(argTypes);
    // The input isn't changed.
    expect(Object.keys(payload.reactComponentMeta.props)).toHaveLength(3);
  });
});

describe("createDocgenProvider", () => {
  const props = () => ({
    icon: { name: "icon", type: enumOf('"add"', '"home"', '"star"') },
    disabled: {
      name: "disabled",
      type: { name: "boolean" },
      declarations: [{ name: "ButtonProps", fileName: "Button.types.ts" }],
    },
    isDisabled: { name: "isDisabled", type: { name: "boolean" } },
  });

  test("cleans what the next provider returns, and passes undefined through", async () => {
    const middleware = createDocgenProvider({ rootDir: dir, iconTypes });
    const provider = middleware(async (input) =>
      input === "none"
        ? undefined
        : { reactComponentMeta: { props: props() } }
    );

    const payload = await provider("button");
    expect(Object.keys(payload?.reactComponentMeta?.props ?? {})).toEqual([
      "icon",
      "isDisabled",
    ]);
    expect(await provider("none")).toBeUndefined();
  });
});
