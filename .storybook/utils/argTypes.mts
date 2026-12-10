/*
 * Cleans up and groups the argTypes that docgen infers for every component.
 *
 * Storybook 11 extracts docgen on the server ("docgenServer" mode, on by
 * default) and skips the preview's second-pass argTypes enhancers. So this
 * runs in two places:
 * - `createDocgenProvider`: a docgen middleware, registered in main.ts with
 *   `experimental_docgenProvider`. It runs in Storybook's docgen worker, on
 *   the payload of every component. Here each prop still carries the
 *   interface it was declared in, which places props inherited from React
 *   Aria and our own field interfaces.
 * - `fixInferredArgTypes`: the same fixes as a preview argTypes enhancer,
 *   for when docgenServer is off. It sees names and types only.
 *
 * The docgen worker imports this file with Node's built-in TypeScript
 * support (hence .mts, which Node loads as an ES module without a warning),
 * so keep it to erasable syntax (no enums, no namespaces, no parameter
 * properties) and give it no runtime imports.
 */
import type { ArgTypesEnhancer } from "storybook/internal/types";

/** The parts of an argType this file reads and writes. */
type ArgType = {
  control?: unknown;
  table?: {
    category?: string;
    disable?: boolean;
    type?: { summary?: string };
    defaultValue?: { summary?: string; detail?: string };
    [key: string]: unknown;
  };
  [key: string]: unknown;
};
type ArgTypes = Record<string, ArgType>;

/** Where a prop was declared, as react-component-meta reports it. */
type PropSource = { name?: string; fileName?: string };
type PropMeta = { parent?: PropSource };

/*
 * Props-table categories, in display order. The story helpers
 * (packages/atomic-elements/storybook/helpers.tsx) use the same set:
 * - no category: the component's own key props (variant, size, value, label…)
 * - "State": isDisabled, isReadOnly, isRequired, isInvalid, isLoading
 * - "Selection": selection props on collection components
 * - "Helper Text": label / description / error text on fields
 * - "Events": on* callbacks
 * - "Accessibility": aria-* props
 * - "Formatting": Intl number, date and list format options
 * - "Positioning": how an overlay is placed against its trigger (offsets,
 *   flipping, boundaries), other than `placement`
 * - "Render Props": className, style
 * - "Advanced": rarely used DOM and React Aria props inherited from the
 *   underlying element, such as autoComplete, enterKeyHint or the
 *   keyboard and layout delegates
 *
 * A prop that already has a category keeps it. A story overrides a category
 * with its own `table.category`, or keeps a prop uncategorized with
 * `table: { category: "" }` (an undefined category doesn't override).
 */
const CATEGORY_ORDER = [
  "State",
  "Selection",
  "Helper Text",
  "Events",
  "Accessibility",
  "Formatting",
  "Positioning",
  "Render Props",
  "Advanced",
];

const STATE_PROPS = new Set([
  "isDisabled",
  "isReadOnly",
  "isRequired",
  "isInvalid",
  "isLoading",
  "loadingLabel",
  "validationBehavior",
  "validate",
]);

const SELECTION_PROPS = new Set([
  "selectionMode",
  "selectionBehavior",
  "selectedKeys",
  "defaultSelectedKeys",
  "disabledKeys",
  "disallowEmptySelection",
  "onSelectionChange",
]);

const HELPER_TEXT_PROPS = new Set([
  "message",
  "error",
  "description",
  "errorMessage",
]);

const ACCESSIBILITY_PROPS = new Set(["id", "role", "excludeFromTabOrder"]);

const RENDER_PROPS = new Set(["className", "style"]);

/**
 * Categories by the interface that declares a prop: our own field
 * interfaces (packages/atomic-elements/src/types/fields.ts), the Intl
 * format options, and React Aria's overlay positioning.
 */
const CATEGORY_BY_INTERFACE: Record<string, string> = {
  HelpTextProps: "Helper Text",
  FieldStatusProps: "State",
  NumberFormatOptions: "Formatting",
  DateTimeFormatOptions: "Formatting",
  DateFormatterOptions: "Formatting",
  ListFormatOptions: "Formatting",
  PositionProps: "Positioning",
  AriaPositionProps: "Positioning",
};

/** Props from the interfaces above that stay with the key props. */
const KEY_PROPS = new Set(["placement", "isOpen"]);

/**
 * Props inherited from React Aria and DOM interfaces that most uses of a
 * component never set. Props from these interfaces that stories document as
 * key props (`value`, `name`, `type`, `minLength`, `autoFocus`…) are left
 * out.
 */
const ADVANCED_PROPS = new Set([
  // Text input DOM attributes
  "autoComplete",
  "autoCorrect",
  "autoCapitalize",
  "spellCheck",
  "inputMode",
  "enterKeyHint",
  "pattern",
  "form",
  // Link attributes other than href, target and rel
  "hrefLang",
  "download",
  "ping",
  "referrerPolicy",
  "routerOptions",
  // Rendering and interaction plumbing
  "elementType",
  "labelElementType",
  "collection",
  "layout",
  "layoutDelegate",
  "keyboardDelegate",
  "isVirtualized",
  "focusMode",
  "getRowText",
  "disallowTypeAhead",
  "shouldFocusWrap",
  "isWheelDisabled",
  "isPressed",
  "preventFocusOnPress",
  "shouldCancelOnPointerExit",
  "allowTextSelectionOnPress",
  "isKeyboardDismissDisabled",
  "shouldCloseOnInteractOutside",
]);

/**
 * Props whose types can't be edited meaningfully in the Controls panel:
 * React nodes and elements, render props, component types and functions.
 * Docgen gives these a JSON object editor, which is worse than no control.
 */
const NON_EDITABLE_TYPE =
  /ReactNode|ReactElement|JSX\.Element|JSXElementConstructor|ElementType|ComponentType|RenderChildren|ModalChildren|FormatterChildren|CollectionChildren|EventHandler|=>/;

/**
 * Props typed exactly `ReactNode` (label, error, message…). A string is a
 * valid ReactNode, so a text control works. `children` is left out: stories
 * often pass elements there, which a text control can't show.
 */
const REACT_NODE_TYPE = /^ReactNode( \| undefined)?$/;

/** Ref props are wiring, not configuration. Hide them from the docs. */
const REF_TYPE = /\bRef(Object)?</;

/** React's own props, which aren't the component's API. */
const HIDDEN_PROPS = new Set(["ref", "key"]);

/** Descriptions for props whose types carry no JSDoc. */
const DEFAULT_DESCRIPTIONS: Record<string, string> = {
  children: "Content of the component.",
  className:
    "Class names for the root element. A function receives the render state.",
  style:
    "Inline styles for the root element. A function receives the render state.",
};

/** Readable type for `className`, instead of classnames' `Argument` type. */
const CLASS_NAME_SUMMARY =
  "string | string[] | Record<string, boolean> | ((renderProps) => string)";

/** The category for a prop, or undefined to leave it uncategorized. */
export function categoryFor(
  name: string,
  parent?: PropSource
): string | undefined {
  // Style props ($padding, $flex…) are shown in their own collapsed section.
  if (name.startsWith("$")) return undefined;

  if (KEY_PROPS.has(name)) return undefined;

  const byInterface = parent?.name && CATEGORY_BY_INTERFACE[parent.name];
  if (byInterface) return byInterface;

  if (SELECTION_PROPS.has(name)) return "Selection";
  if (STATE_PROPS.has(name)) return "State";
  if (HELPER_TEXT_PROPS.has(name)) return "Helper Text";
  if (/^on[A-Z]/.test(name)) return "Events";
  if (
    name.startsWith("aria-") ||
    name.endsWith("AriaLabel") ||
    ACCESSIBILITY_PROPS.has(name)
  ) {
    return "Accessibility";
  }
  if (RENDER_PROPS.has(name)) return "Render Props";
  if (ADVANCED_PROPS.has(name)) return "Advanced";
  return undefined;
}

/**
 * Fixes and categorizes argTypes. `props` is react-component-meta's prop
 * list, when there is one: it says which interface declared each prop.
 * Returns the argTypes ordered by category, so the props table shows the
 * categories in CATEGORY_ORDER.
 */
export function enhanceArgTypes(
  argTypes: ArgTypes,
  props: Record<string, PropMeta> = {}
): ArgTypes {
  const fixed = Object.entries(argTypes).map(
    ([name, argType]) =>
      [name, enhanceArgType(name, argType, props[name]?.parent)] as const
  );
  return Object.fromEntries(
    fixed
      .map((entry, index) => ({ entry, index, rank: rank(entry[1]) }))
      .sort((a, b) => a.rank - b.rank || a.index - b.index)
      .map(({ entry }) => entry)
  );
}

/** Uncategorized first, then CATEGORY_ORDER, then any other category. */
function rank(argType: ArgType): number {
  const category = argType.table?.category;
  if (!category) return 0;
  const index = CATEGORY_ORDER.indexOf(category);
  return index === -1 ? CATEGORY_ORDER.length + 1 : index + 1;
}

function enhanceArgType(
  name: string,
  argType: ArgType,
  parent?: PropSource
): ArgType {
  const table = { ...argType.table };
  let control = argType.control;
  const summary = String(table.type?.summary ?? "");
  const isInferredObject =
    control !== false &&
    (control === undefined || (control as { type?: string }).type === "object");

  if (HIDDEN_PROPS.has(name) || REF_TYPE.test(summary)) {
    table.disable = true;
  }

  if (name === "className") {
    control = { type: "text" };
    table.type = { summary: CLASS_NAME_SUMMARY };
  } else if (!isInferredObject) {
    // A control set by a story or helper stays.
  } else if (/^on[A-Z]/.test(name)) {
    // Event handlers log to the Actions panel; they have no useful control.
    control = false;
  } else if (name !== "children" && REACT_NODE_TYPE.test(summary)) {
    control = { type: "text" };
  } else if (NON_EDITABLE_TYPE.test(summary)) {
    control = false;
  }

  const defaultSummary = unquoteDefault(table.defaultValue?.summary);
  if (defaultSummary !== undefined) {
    table.defaultValue = { ...table.defaultValue, summary: defaultSummary };
  }

  if (table.category === undefined) {
    const category = categoryFor(name, parent);
    if (category) table.category = category;
  }

  const result: ArgType = { ...argType, table };
  if (!argType.description && DEFAULT_DESCRIPTIONS[name]) {
    result.description = DEFAULT_DESCRIPTIONS[name];
  }
  if (control !== undefined) result.control = control;
  return result;
}

/**
 * For string-typed props, Storybook JSON-stringifies the docgen default, so
 * a JSDoc `@default "medium"` shows as `"\"medium\""`. Undo the extra layer,
 * so `@default "medium"` always displays as `"medium"`. Returns undefined
 * when the summary doesn't need changing.
 */
function unquoteDefault(summary: unknown): string | undefined {
  if (typeof summary !== "string" || !/^"\\".*\\""$/.test(summary)) {
    return undefined;
  }
  try {
    return JSON.parse(summary);
  } catch {
    return undefined;
  }
}

/**
 * Preview argTypes enhancer, for when docgenServer is off. Storybook skips
 * second-pass enhancers in docgenServer mode, where `createDocgenProvider`
 * does this work instead.
 *
 * Runs after the built-in control inference, so it sees the final controls.
 * Explicit controls from stories (such as a text control on `children`) are
 * left alone: only inferred object editors are replaced.
 */
export const fixInferredArgTypes: ArgTypesEnhancer = ({ argTypes }) =>
  enhanceArgTypes(argTypes as ArgTypes) as typeof argTypes;

fixInferredArgTypes.secondPass = true;

/*
 * Docgen middleware. The worker calls `createDocgenProvider` once, then
 * passes each component's payload through the provider it returns. The
 * argTypes and react-component-meta props come from the React renderer's
 * provider, which runs before this one.
 */
type ComponentDocgen = {
  argTypes?: ArgTypes;
  reactComponentMeta?: { props?: Record<string, PropMeta> };
  [key: string]: unknown;
};
type DocgenPayload = ComponentDocgen & {
  subcomponents?: Record<string, ComponentDocgen>;
};
type DocgenProvider = (input: unknown) => Promise<DocgenPayload | undefined>;

function enhanceComponent<T extends ComponentDocgen>(docgen: T): T {
  if (!docgen.argTypes) return docgen;
  return {
    ...docgen,
    argTypes: enhanceArgTypes(
      docgen.argTypes,
      docgen.reactComponentMeta?.props
    ),
  };
}

export function createDocgenProvider() {
  return (next: DocgenProvider): DocgenProvider =>
    async (input) => {
      const payload = await next(input);
      if (!payload) return payload;
      const { subcomponents } = payload;
      return {
        ...enhanceComponent(payload),
        ...(subcomponents && {
          subcomponents: Object.fromEntries(
            Object.entries(subcomponents).map(([name, sub]) => [
              name,
              enhanceComponent(sub),
            ])
          ),
        }),
      };
    };
}
