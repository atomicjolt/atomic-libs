// @ts-check
/**
 * A Storybook docgen provider (`experimental_docgenProvider` in main.ts) that
 * cleans up the props React's component-meta docgen extracts. Those props are
 * what the component manifest, and so the Storybook MCP server, shows agents.
 * They come from a separate pass from `reactDocgenTypescriptOptions`, so that
 * config (its `propFilter`, for one) doesn't reach them.
 *
 * It runs in Storybook's docgen worker, after React's provider, and changes
 * only `reactComponentMeta` (the component's and its subcomponents'). The
 * `argTypes` Storybook derived from it are left as they are, so controls keep
 * working.
 *
 * - Icon props: a union of every Material icon name (thousands of string
 *   literals) is shown as the icon type's name, e.g. `MaterialIcons`.
 * - Deprecated props: props whose declaration has a `@deprecated` JSDoc tag
 *   are left out, as the docs pages do. They stay in the types, where the tag
 *   points people at the replacement.
 *
 * Plain JavaScript, not TypeScript: the worker loads it with a native
 * `import()`.
 */
import { readFileSync, statSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";
import ts from "typescript";

/**
 * @typedef {{ name: string, file: string }} IconType
 *   A union type of icon names: its name, and the file that declares it.
 * @typedef {{ rootDir: string, iconTypes?: IconType[] }} CleanDocgenOptions
 *   `rootDir`: what relative paths in the docgen are relative to.
 * @typedef {{ value: string }} EnumMember
 * @typedef {{ name: string, raw?: string, value?: EnumMember[] }} PropType
 * @typedef {{ name: string, fileName: string }} Declaration
 * @typedef {{ name: string, type?: PropType, declarations?: Declaration[] }} Prop
 * @typedef {{ props?: Record<string, Prop> }} ComponentMeta
 * @typedef {{ reactComponentMeta?: ComponentMeta,
 *   subcomponents?: Record<string, { reactComponentMeta?: ComponentMeta }> }} Payload
 * @typedef {(input: unknown) => Promise<Payload | undefined>} DocgenProvider
 */

/**
 * The entry point Storybook's docgen worker calls.
 * @param {CleanDocgenOptions} options
 * @returns {(next: DocgenProvider) => DocgenProvider}
 */
export function createDocgenProvider(options) {
  const cleanPayload = createDocgenCleaner(options);
  return (next) => async (input) => {
    const payload = await next(input);
    return payload && cleanPayload(payload);
  };
}

/**
 * @param {CleanDocgenOptions} options
 * @returns {(payload: Payload) => Payload}
 */
export function createDocgenCleaner({ rootDir, iconTypes = [] }) {
  const iconSets = iconTypes
    .map(({ name, file }) => ({ name, members: readUnionMembers(file) }))
    // Largest first, so a set that another matched set already covers isn't
    // listed as well.
    .sort((a, b) => b.members.size - a.members.size);
  const isDeprecated = createDeprecationLookup(rootDir);

  /** @param {ComponentMeta | undefined} meta */
  const cleanMeta = (meta) => {
    if (!meta?.props) return meta;
    const props = Object.fromEntries(
      Object.entries(meta.props)
        .filter(([, prop]) => !isDeprecated(prop))
        .map(([key, prop]) => [key, collapseIconUnion(prop, iconSets)])
    );
    return { ...meta, props };
  };

  return (payload) => ({
    ...payload,
    ...(payload.reactComponentMeta && {
      reactComponentMeta: cleanMeta(payload.reactComponentMeta),
    }),
    ...(payload.subcomponents && {
      subcomponents: Object.fromEntries(
        Object.entries(payload.subcomponents).map(([name, sub]) => [
          name,
          sub.reactComponentMeta
            ? { ...sub, reactComponentMeta: cleanMeta(sub.reactComponentMeta) }
            : sub,
        ])
      ),
    }),
  });
}

/**
 * Replaces the members of an icon union with the icon type's name. A prop
 * typed `MaterialIcons` comes out of docgen as an enum of every icon name.
 * Other members (`undefined`, `string & {}`) are kept.
 *
 * @param {Prop} prop
 * @param {{ name: string, members: Set<string> }[]} iconSets
 * @returns {Prop}
 */
export function collapseIconUnion(prop, iconSets) {
  const members = prop.type?.name === "enum" ? prop.type.value : undefined;
  if (!members || members.length === 0) return prop;

  const values = new Set(members.map((member) => member.value));
  /** @type {Set<string>} */
  const covered = new Set();
  /** @type {string[]} */
  const matched = [];
  for (const { name, members: icons } of iconSets) {
    if (icons.size === 0 || ![...icons].every((icon) => values.has(icon))) {
      continue;
    }
    // Skip a set the sets already matched cover in full.
    if ([...icons].every((icon) => covered.has(icon))) continue;
    matched.push(name);
    icons.forEach((icon) => covered.add(icon));
  }
  if (matched.length === 0) return prop;

  const rest = members
    .map((member) => member.value)
    .filter((value) => !covered.has(value));
  const collapsed = [...matched, ...rest];
  return {
    ...prop,
    type: {
      ...prop.type,
      name: "enum",
      raw: collapsed.join(" | "),
      value: collapsed.map((value) => ({ value })),
    },
  };
}

/**
 * The string literal members of a generated union type file, such as
 * `export type MaterialIcons = | "10k" | "10mp" ...`, quoted as docgen quotes
 * them (`"10k"`).
 *
 * @param {string} file
 * @returns {Set<string>}
 */
export function readUnionMembers(file) {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest
  );
  /** @type {Set<string>} */
  const members = new Set();
  /** @param {ts.Node} node */
  const visit = (node) => {
    if (ts.isLiteralTypeNode(node) && ts.isStringLiteral(node.literal)) {
      members.add(JSON.stringify(node.literal.text));
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return members;
}

/**
 * Returns a function that tells whether a prop is deprecated: whether a
 * declaration it came from (an interface or object type) marks it with
 * `@deprecated`. Docgen keeps where each prop is declared, but not its JSDoc
 * tags, so this reads them from the source. Parsed files are cached until
 * they change.
 *
 * @param {string} rootDir
 * @returns {(prop: Prop) => boolean}
 */
export function createDeprecationLookup(rootDir) {
  /** @type {Map<string, { mtimeMs: number, deprecated: Map<string, Set<string>> }>} */
  const cache = new Map();

  /** @param {string} file */
  const deprecatedPropsIn = (file) => {
    let mtimeMs;
    try {
      mtimeMs = statSync(file).mtimeMs;
    } catch {
      return undefined;
    }
    const cached = cache.get(file);
    if (cached?.mtimeMs === mtimeMs) return cached.deprecated;
    const deprecated = findDeprecatedProps(
      ts.createSourceFile(
        file,
        readFileSync(file, "utf8"),
        ts.ScriptTarget.Latest,
        // Parent pointers: reading JSDoc tags needs them.
        true
      )
    );
    cache.set(file, { mtimeMs, deprecated });
    return deprecated;
  };

  return (prop) =>
    (prop.declarations ?? []).some((declaration) => {
      const file = isAbsolute(declaration.fileName)
        ? declaration.fileName
        : resolve(rootDir, declaration.fileName);
      return (
        deprecatedPropsIn(file)?.get(declaration.name)?.has(prop.name) ?? false
      );
    });
}

/**
 * Maps each interface and object type alias in a file to the names of its
 * members marked `@deprecated`.
 *
 * @param {ts.SourceFile} source
 * @returns {Map<string, Set<string>>}
 */
export function findDeprecatedProps(source) {
  /** @type {Map<string, Set<string>>} */
  const result = new Map();

  /** @param {string} owner @param {ts.NodeArray<ts.TypeElement>} members */
  const collect = (owner, members) => {
    for (const member of members) {
      if (!member.name || !ts.getJSDocDeprecatedTag(member)) continue;
      const name = ts.isIdentifier(member.name) || ts.isStringLiteral(member.name)
        ? member.name.text
        : undefined;
      if (!name) continue;
      if (!result.has(owner)) result.set(owner, new Set());
      result.get(owner)?.add(name);
    }
  };

  /** @param {string} owner @param {ts.TypeNode} type */
  const collectFromType = (owner, type) => {
    if (ts.isTypeLiteralNode(type)) collect(owner, type.members);
    else if (ts.isIntersectionTypeNode(type) || ts.isUnionTypeNode(type)) {
      type.types.forEach((part) => collectFromType(owner, part));
    } else if (ts.isParenthesizedTypeNode(type)) {
      collectFromType(owner, type.type);
    }
  };

  /** @param {ts.Node} node */
  const visit = (node) => {
    if (ts.isInterfaceDeclaration(node)) {
      collect(node.name.text, node.members);
    } else if (ts.isTypeAliasDeclaration(node)) {
      collectFromType(node.name.text, node.type);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return result;
}
