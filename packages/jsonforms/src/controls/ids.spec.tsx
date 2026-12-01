import { describe, expect, it } from "vitest";
import type { JsonSchema } from "@jsonforms/core";
import { controlFor, renderForm } from "../testing/renderForm.js";

const schema: JsonSchema = {
  type: "object",
  properties: {
    text: { type: "string", title: "Text" },
    number: { type: "number", title: "Number" },
    color: { type: "string", title: "Color", enum: ["red", "green"] },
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

const controls: [string, string, Record<string, any>?][] = [
  ["text", "text"],
  ["textarea", "text", { multi: true }],
  ["suggest", "text", { suggest: ["a", "b"] }],
  ["number", "number"],
  ["select", "color"],
  ["radio", "color", { format: "radio" }],
  ["combobox", "color", { autocomplete: true }],
  ["multi-select", "tags"],
  ["date", "due"],
  ["time", "at"],
  ["date-time", "when"],
  ["checkbox", "done"],
  ["toggle", "done", { toggle: true }],
];

describe("element ids", () => {
  it.each(controls)("%s control has no duplicate ids", (_, property, options) => {
    const { container } = renderForm(schema, { uischema: controlFor(property, options) });

    // Collection components render a hidden copy inside a <template>.
    const ids = [...container.querySelectorAll("[id]")]
      .filter((element) => !element.closest("template"))
      .map((element) => element.id);

    expect(ids.filter((id, index) => ids.indexOf(id) !== index)).toEqual([]);
  });
});
