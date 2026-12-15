import { describe, expect, it, vi } from "vitest";
import type { JsonSchema } from "@jsonforms/core";
import { fillClearedFields } from "./clearedFields.js";

const schema: JsonSchema = {
  type: "object",
  properties: {
    name: { type: "string" },
    region: { type: ["string", "null"], enum: ["us", "eu", null] },
    count: { type: "integer" },
    tags: { type: "array", items: { type: "string" } },
    level: { oneOf: [{ const: 1 }, { const: 2 }] },
    settings: {
      type: "object",
      properties: { color: { type: "string" }, size: { type: "number" } },
    },
    extra: { type: "object" },
  },
};

const initial = {
  name: "Ada",
  region: "us",
  count: 3,
  tags: ["a"],
  level: 2,
  settings: { color: "red", size: 2 },
  extra: { anything: 1 },
};

describe("fillClearedFields", () => {
  it('fills cleared fields with an empty value by type for "empty"', () => {
    const data = { settings: {}, extra: {} };
    expect(fillClearedFields(schema, initial, data, "empty")).toEqual({
      name: "",
      region: "",
      count: null,
      tags: [],
      level: null,
      settings: { color: "", size: null },
      extra: {},
    });
  });

  it("leaves fields that had no value when the form loaded", () => {
    expect(fillClearedFields(schema, { name: "Ada" }, {}, "empty")).toEqual({ name: "" });
  });

  it("leaves fields that still have a value", () => {
    const data = { ...initial, name: "Grace" };
    expect(fillClearedFields(schema, initial, data, "empty")).toEqual(data);
  });

  it("leaves keys the schema doesn't describe, so a free-form object can drop them", () => {
    const data = { ...initial, extra: {} };
    expect(fillClearedFields(schema, initial, data, "empty").extra).toEqual({});
  });

  it("calls a function with each cleared field's path and schema", () => {
    const value = vi.fn((path: string) => (path === "name" ? null : undefined));
    const data = { ...initial, name: undefined, settings: { color: "red" } };

    const result = fillClearedFields(schema, initial, data, value);

    expect(value).toHaveBeenCalledWith("name", { type: "string" });
    expect(value).toHaveBeenCalledWith("settings.size", { type: "number" });
    expect(result.name).toBeNull();
    // undefined from the function leaves the field out.
    expect(result.settings).toEqual({ color: "red" });
  });

  it("doesn't change the data it's given", () => {
    const data = { settings: {} as Record<string, unknown> };
    fillClearedFields(schema, initial, data, "empty");
    expect(data).toEqual({ settings: {} });
  });
});
