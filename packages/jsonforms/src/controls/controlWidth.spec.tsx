import { describe, expect, it } from "vitest";
import type { JsonSchema } from "@jsonforms/core";
import { controlFor, renderForm } from "../testing/renderForm.js";
import { renderCell } from "../testing/renderCell.js";

const schema: JsonSchema = {
  type: "object",
  properties: {
    text: { type: "string", title: "Text" },
    number: { type: "number", title: "Number" },
    integer: { type: "integer", title: "Integer" },
    color: { type: "string", title: "Color", enum: ["red", "green"] },
    size: {
      type: "string",
      title: "Size",
      oneOf: [
        { const: "s", title: "Small" },
        { const: "l", title: "Large" },
      ],
    },
    tags: {
      type: "array",
      title: "Tags",
      uniqueItems: true,
      items: { type: "string", enum: ["a", "b"] },
    },
    due: { type: "string", format: "date", title: "Due" },
    at: { type: "string", format: "time", title: "At" },
    when: { type: "string", format: "date-time", title: "When" },
    done: { type: "boolean", title: "Done" },
  },
};

/**
 * The `is-<size>` width classes on the field's root element. (Inner parts such
 * as icons and buttons carry their own size classes, so only the root counts.)
 */
function sizeClasses(container: HTMLElement) {
  // react-aria may render a <template> before the field.
  const root = container.querySelector(":scope > :not(template)");
  const classes = new Set(root?.classList ?? []);
  return [...classes].filter((name) => /^is-(small|medium|large|full|auto)$/.test(name));
}

const sizedControls: [string, string, Record<string, any>?][] = [
  ["text", "text"],
  ["textarea", "text", { multi: true }],
  ["suggest", "text", { suggest: ["a", "b"] }],
  ["number", "number"],
  ["integer", "integer"],
  ["enum select", "color"],
  ["oneOf select", "size"],
  ["enum combobox", "color", { autocomplete: true }],
  ["oneOf combobox", "size", { autocomplete: true }],
  ["multi-select", "tags"],
  ["date", "due"],
  ["time", "at"],
  ["date-time", "when"],
];

const sizedCells: [string, string, Record<string, any>?][] = [
  ["text", "text"],
  ["textarea", "text", { multi: true }],
  ["number", "number"],
  ["enum select", "color"],
  ["oneOf select", "size"],
  ["date", "due"],
  ["time", "at"],
  ["date-time", "when"],
];

describe("control width", () => {
  describe.each(sizedControls)("%s control", (_, property, options = {}) => {
    it("fills its layout by default", () => {
      const { container } = renderForm(schema, { uischema: controlFor(property, options) });
      expect(sizeClasses(container)).toEqual(["is-full"]);
    });

    it("is medium with options.trim", () => {
      const { container } = renderForm(schema, {
        uischema: controlFor(property, { ...options, trim: true }),
      });
      expect(sizeClasses(container)).toEqual(["is-medium"]);
    });

    it("lets options.props.size override the default and trim", () => {
      const { container } = renderForm(schema, {
        uischema: controlFor(property, { ...options, trim: true, props: { size: "large" } }),
      });
      expect(sizeClasses(container)).toEqual(["is-large"]);
    });
  });

  describe.each(sizedCells)("%s cell", (_, property, options = {}) => {
    it("fills its column by default", () => {
      const { container } = renderCell(schema, property, { uiOptions: options });
      expect(sizeClasses(container)).toEqual(["is-full"]);
    });

    it("is medium with options.trim", () => {
      const { container } = renderCell(schema, property, {
        uiOptions: { ...options, trim: true },
      });
      expect(sizeClasses(container)).toEqual(["is-medium"]);
    });

    it("lets options.props.size override the default and trim", () => {
      const { container } = renderCell(schema, property, {
        uiOptions: { ...options, trim: true, props: { size: "small" } },
      });
      expect(sizeClasses(container)).toEqual(["is-small"]);
    });
  });

  // CheckBox, ToggleSwitch and RadioGroup have no width, so they take no size.
  it.each([
    ["checkbox", "done", undefined],
    ["toggle", "done", { toggle: true }],
    ["radio", "color", { format: "radio" }],
  ] as const)("does not size the %s control", (_, property, options) => {
    const { container } = renderForm(schema, { uischema: controlFor(property, options) });
    expect(sizeClasses(container)).toEqual([]);
  });

  it("does not size the checkbox cell", () => {
    const { container } = renderCell(schema, "done");
    expect(sizeClasses(container)).toEqual([]);
  });
});
