import { describe, expect, it } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { JsonSchema } from "@jsonforms/core";
import { controlFor, renderForm } from "../../testing/renderForm.js";
import { renderCell } from "../../testing/renderCell.js";

const schema = {
  type: "object",
  properties: {
    price: { type: "number", title: "Price" },
    count: { type: "integer", title: "Count", minimum: 0 },
  },
} as const;

describe("AtomicNumberControl", () => {
  it("renders the value", () => {
    renderForm(schema, { uischema: controlFor("price"), data: { price: 2.5 } });
    expect(screen.getByRole("textbox", { name: "Price" })).toHaveValue("2.5");
  });

  it("stores the typed number on blur", async () => {
    const form = renderForm(schema, { uischema: controlFor("price") });

    await userEvent.type(screen.getByRole("textbox", { name: "Price" }), "12.75");
    await userEvent.tab();

    await waitFor(() => expect(form.latestData()).toEqual({ price: 12.75 }));
  });

  it("doesn't accept a decimal point for integers", async () => {
    const form = renderForm(schema, { uischema: controlFor("count") });

    await userEvent.type(screen.getByRole("textbox", { name: "Count" }), "3.7");
    await userEvent.tab();

    await waitFor(() => expect(form.latestData()).toEqual({ count: 37 }));
  });

  it("shows a stored non-integer rounded for integer fields", () => {
    renderForm(schema, { uischema: controlFor("count"), data: { count: 3.7 } });
    expect(screen.getByRole("textbox", { name: "Count" })).toHaveValue("4");
  });

  describe('a nullable integer (type: ["integer", "null"])', () => {
    const nullableSchema: JsonSchema = {
      type: "object",
      properties: { count: { type: ["integer", "null"], title: "Count" } },
    };

    it("doesn't accept a decimal point", async () => {
      const form = renderForm(nullableSchema, { uischema: controlFor("count") });

      await userEvent.type(screen.getByRole("textbox", { name: "Count" }), "3.7");
      await userEvent.tab();

      await waitFor(() => expect(form.latestData()).toEqual({ count: 37 }));
    });

    it("shows a stored non-integer rounded", () => {
      renderForm(nullableSchema, { uischema: controlFor("count"), data: { count: 3.7 } });
      expect(screen.getByRole("textbox", { name: "Count" })).toHaveValue("4");
    });

    it("renders as a cell with integer formatting", () => {
      renderCell(nullableSchema, "count", { data: { count: 3.7 } });
      expect(screen.getByRole("textbox", { name: "Count" })).toHaveValue("4");
    });
  });

  it("stores undefined when cleared", async () => {
    const form = renderForm(schema, { uischema: controlFor("price"), data: { price: 5 } });

    await userEvent.clear(screen.getByRole("textbox", { name: "Price" }));
    await userEvent.tab();

    await waitFor(() => expect(form.latestData()).toEqual({ price: undefined }));
  });

  it("is read-only in a readonly form", () => {
    renderForm(schema, { uischema: controlFor("price"), data: { price: 1 }, readonly: true });
    expect(screen.getByRole("textbox", { name: "Price" })).toHaveAttribute("readonly");
  });

  it("renders as a cell, named by the schema title", () => {
    renderCell(schema, "price", { data: { price: 3 } });
    expect(screen.getByRole("textbox", { name: "Price" })).toHaveValue("3");
    expect(screen.queryByText("Price")).not.toBeInTheDocument();
  });
  describe("a number with choices (enum / oneOf)", () => {
    const choiceSchema: JsonSchema = {
      type: "object",
      properties: {
        site: {
          type: "number",
          title: "Site",
          oneOf: [
            { const: 1, title: "First site" },
            { const: 2, title: "Second site" },
          ],
        },
        level: { type: "integer", title: "Level", enum: [1, 2, 3] },
        group: { type: ["number", "null"], title: "Group", oneOf: [{ const: null, title: "None" }] },
      },
    };

    it("renders a oneOf number as a dropdown showing the title", () => {
      renderForm(choiceSchema, { uischema: controlFor("site"), data: { site: 1 } });
      expect(screen.queryByRole("textbox", { name: "Site" })).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: /Site/ })).toHaveTextContent("First site");
    });

    it("renders an enum integer as a dropdown", () => {
      renderForm(choiceSchema, { uischema: controlFor("level"), data: { level: 2 } });
      expect(screen.queryByRole("textbox", { name: "Level" })).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: /Level/ })).toHaveTextContent("2");
    });

    it("renders a nullable oneOf number with a null choice as a dropdown", () => {
      renderForm(choiceSchema, { uischema: controlFor("group"), data: { group: null } });
      expect(screen.getByRole("button", { name: /Group/ })).toHaveTextContent("None");
    });

    it("renders a oneOf number cell as a dropdown", () => {
      renderCell(choiceSchema, "site", { data: { site: 2 } });
      expect(screen.queryByRole("textbox", { name: "Site" })).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: /Site/ })).toHaveTextContent("Second site");
    });
  });
});
