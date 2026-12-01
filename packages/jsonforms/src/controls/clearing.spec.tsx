import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { JsonSchema } from "@jsonforms/core";
import { controlFor, renderForm } from "../testing/renderForm.js";

// What a cleared field sends is decided by its schema `default`: AJV's
// `useDefaults` (on in createAtomicAjv) refills a removed key from it. These
// tests check the serialized request body, since `toEqual` can't tell a
// missing key from an undefined one.

const formWith = (field: JsonSchema) =>
  ({ type: "object", properties: { field: { title: "Field", ...field } } }) as JsonSchema;

/** The request body a client would send for the current data. */
const body = (form: ReturnType<typeof renderForm>) => JSON.stringify(form.latestData());

describe("clearing a field", () => {
  describe.each([
    ["text", { type: "string" }, "Ada", {}],
    ["textarea", { type: "string" }, "Ada", { multi: true }],
    ["number", { type: "number" }, 5, {}],
  ] as const)("%s control", (_, field, initial, options) => {
    async function clear(schema: JsonSchema) {
      const form = renderForm(schema, {
        uischema: controlFor("field", options),
        data: { field: initial },
      });
      const input = screen.getByRole("textbox", { name: "Field" });
      await userEvent.clear(input);
      await userEvent.tab();
      return { form, input };
    }

    it("removes the key with no default", async () => {
      const { form } = await clear(formWith(field));
      await waitFor(() => expect(body(form)).toBe("{}"));
    });

    it("sends the default when there is one", async () => {
      const zero = field.type === "string" ? "" : 0;
      const { form } = await clear(formWith({ ...field, default: zero }));
      await waitFor(() => expect(body(form)).toBe(JSON.stringify({ field: zero })));
    });

    it("sends null for a nullable field with default: null", async () => {
      const { form, input } = await clear(
        formWith({ ...field, type: [field.type, "null"], default: null }),
      );
      await waitFor(() => expect(body(form)).toBe('{"field":null}'));
      expect(input).toHaveValue("");
    });

    it("can't be emptied with a non-empty default", async () => {
      const filled = field.type === "string" ? "x" : 7;
      const { form, input } = await clear(formWith({ ...field, default: filled }));
      await waitFor(() => expect(body(form)).toBe(JSON.stringify({ field: filled })));
      expect(input).toHaveValue(String(filled));
    });
  });

  describe("multi-select control", () => {
    const tags: JsonSchema = {
      type: "array",
      uniqueItems: true,
      items: { type: "string", enum: ["news", "travel"] },
    };

    async function clear(schema: JsonSchema) {
      const form = renderForm(schema, { uischema: controlFor("field"), data: { field: ["news"] } });
      await userEvent.click(screen.getByRole("button", { name: /Field/ }));
      const listbox = await screen.findByRole("listbox");
      await userEvent.click(within(listbox).getByRole("option", { name: "news" }));
      return form;
    }

    it("removes the key with no default", async () => {
      const form = await clear(formWith(tags));
      await waitFor(() => expect(body(form)).toBe("{}"));
    });

    it("sends [] with default: []", async () => {
      const form = await clear(formWith({ ...tags, default: [] }));
      await waitFor(() => expect(body(form)).toBe('{"field":[]}'));
    });
  });
});
