import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import type { JsonSchema } from "@jsonforms/core";
import { controlFor, renderForm } from "../testing/renderForm.js";

// Every property shares the same title and description, so each control can
// be checked for the same strings.
const title = "Schema title";
const description = "Schema description";
const common = { title, description };

const schema: JsonSchema = {
  type: "object",
  properties: {
    text: { type: "string", ...common },
    number: { type: "number", ...common },
    integer: { type: "integer", ...common },
    color: { type: "string", enum: ["red", "green"], ...common },
    size: {
      type: "string",
      oneOf: [
        { const: "s", title: "Small" },
        { const: "l", title: "Large" },
      ],
      ...common,
    },
    tags: {
      type: "array",
      uniqueItems: true,
      items: { type: "string", enum: ["a", "b"] },
      ...common,
    },
    due: { type: "string", format: "date", ...common },
    at: { type: "string", format: "time", ...common },
    when: { type: "string", format: "date-time", ...common },
    done: { type: "boolean", ...common },
  },
};

const controls: [string, string, Record<string, any>?][] = [
  ["text", "text"],
  ["textarea", "text", { multi: true }],
  ["suggest", "text", { suggest: ["a", "b"] }],
  ["number", "number"],
  ["integer", "integer"],
  ["enum select", "color"],
  ["oneOf select", "size"],
  ["enum radio", "color", { format: "radio" }],
  ["oneOf radio", "size", { format: "radio" }],
  ["enum combobox", "color", { autocomplete: true }],
  ["oneOf combobox", "size", { autocomplete: true }],
  ["multi-select", "tags"],
  ["date", "due"],
  ["time", "at"],
  ["date-time", "when"],
  ["checkbox", "done"],
  ["toggle", "done", { toggle: true }],
];

// Some fields (e.g. a select's hidden native <select>) repeat their label, so
// count matches rather than requiring exactly one.
const shown = (text: string) => screen.queryAllByText(text).length > 0;

describe("options.props label / message overrides", () => {
  describe.each(controls)("%s control", (_, property, options = {}) => {
    it("shows the schema title and description by default", () => {
      renderForm(schema, { uischema: controlFor(property, options) });
      expect(shown(title)).toBe(true);
      expect(shown(description)).toBe(true);
    });

    it("lets options.props.label replace the title", () => {
      renderForm(schema, {
        uischema: controlFor(property, { ...options, props: { label: "Custom label" } }),
      });
      expect(shown("Custom label")).toBe(true);
      expect(shown(title)).toBe(false);
    });

    it("lets options.props.message replace the description", () => {
      renderForm(schema, {
        uischema: controlFor(property, { ...options, props: { message: "Custom message" } }),
      });
      expect(shown("Custom message")).toBe(true);
      expect(shown(description)).toBe(false);
    });
  });

  it("names the checkbox with options.props.label", () => {
    renderForm(schema, { uischema: controlFor("done", { props: { label: "Custom label" } }) });
    expect(screen.getByRole("checkbox", { name: "Custom label" })).toBeInTheDocument();
  });

  it("names the toggle with options.props.label", () => {
    renderForm(schema, {
      uischema: controlFor("done", { toggle: true, props: { label: "Custom label" } }),
    });
    expect(screen.getByRole("switch", { name: "Custom label" })).toBeInTheDocument();
  });
});
