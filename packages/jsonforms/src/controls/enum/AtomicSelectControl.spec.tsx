import type { JsonSchema } from "@jsonforms/core";
import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { controlFor, renderForm } from "../../testing/renderForm.js";
import { renderCell } from "../../testing/renderCell.js";

const schema: JsonSchema = {
  type: "object",
  properties: {
    color: { type: "string", title: "Color", enum: ["red", "green", "blue"] },
    level: {
      title: "Level",
      oneOf: [
        { const: null, title: "None" },
        { const: 1, title: "Low" },
        { const: 2, title: "High" },
      ],
    },
  },
};

async function choose(name: string, option: string) {
  await userEvent.click(screen.getByRole("button", { name: new RegExp(name) }));
  await userEvent.click(within(await screen.findByRole("listbox")).getByRole("option", { name: option }));
}

describe("AtomicSelectControl", () => {
  it("selects an enum value", async () => {
    const form = renderForm(schema, { uischema: controlFor("color") });

    await choose("Color", "green");

    await waitFor(() => expect(form.latestData()).toEqual({ color: "green" }));
  });

  it("shows the current oneOf title and stores the const, including null", async () => {
    const form = renderForm(schema, { uischema: controlFor("level"), data: { level: 2 } });

    expect(screen.getByRole("button", { name: /Level/ })).toHaveTextContent("High");
    await choose("Level", "None");

    await waitFor(() => expect(form.latestData()).toEqual({ level: null }));
  });

  it("renders as a cell", async () => {
    const form = renderCell(schema, "color");

    await choose("Color", "blue");

    await waitFor(() => expect(form.latestData()).toEqual({ color: "blue" }));
  });
});

describe("AtomicRadioControl", () => {
  it.each(["color", "level"])("renders %s as radios for options.format radio", async (property) => {
    const form = renderForm(schema, { uischema: controlFor(property, { format: "radio" }) });

    const label = property === "color" ? "blue" : "Low";
    await userEvent.click(screen.getByRole("radio", { name: label }));

    await waitFor(() =>
      expect(form.latestData()).toEqual({ [property]: property === "color" ? "blue" : 1 }),
    );
  });
});

describe("AtomicComboBoxControl", () => {
  it("filters and selects for options.autocomplete", async () => {
    const form = renderForm(schema, { uischema: controlFor("color", { autocomplete: true }) });

    await userEvent.type(screen.getByRole("combobox", { name: "Color" }), "gr");
    await userEvent.click(await screen.findByRole("option", { name: "green" }));

    await waitFor(() => expect(form.latestData()).toEqual({ color: "green" }));
  });

  it.each(["color", "level"])('renders %s as a combobox for options.format: "combobox"', (property) => {
    renderForm(schema, { uischema: controlFor(property, { format: "combobox" }) });

    const label = property === "color" ? "Color" : "Level";
    expect(screen.getByRole("combobox", { name: label })).toBeInTheDocument();
  });
});

// A nullable choice: `null` must be one of the choices, or it fails `enum` /
// `oneOf` validation. See "Nullable fields" in docs/Validation.mdx.
describe("nullable choices", () => {
  const nullable: JsonSchema = {
    type: "object",
    properties: {
      region: {
        type: ["string", "null"],
        title: "Region",
        oneOf: [
          { const: "us", title: "United States" },
          { const: null, title: "None" },
        ],
      },
      zone: { type: ["string", "null"], title: "Zone", enum: ["us", null] },
      strict: { type: ["string", "null"], title: "Strict", enum: ["us"] },
    },
  };

  it("shows a stored null as the titled null option", () => {
    renderForm(nullable, { uischema: controlFor("region"), data: { region: null } });
    expect(screen.getByRole("button", { name: /Region/ })).toHaveTextContent("None");
  });

  it("shows a stored null in a combobox and radio group", () => {
    const { unmount } = renderForm(nullable, {
      uischema: controlFor("region", { autocomplete: true }),
      data: { region: null },
    });
    expect(screen.getByRole("combobox", { name: "Region" })).toHaveValue("None");
    unmount();

    renderForm(nullable, {
      uischema: controlFor("region", { format: "radio" }),
      data: { region: null },
    });
    expect(screen.getByRole("radio", { name: "None" })).toBeChecked();
  });

  it("stores null when the null option is picked", async () => {
    const form = renderForm(nullable, { uischema: controlFor("region"), data: { region: "us" } });

    await choose("Region", "None");

    await waitFor(() => expect(form.latestData()).toEqual({ region: null }));
    expect(form.latestErrors()).toEqual([]);
  });

  it("accepts null when it's in the enum", async () => {
    const form = renderForm(nullable, { uischema: controlFor("zone"), data: { zone: null } });
    await waitFor(() => expect(form.latestErrors()).toEqual([]));
  });

  it("rejects null when the choices don't include it, even with a nullable type", async () => {
    const form = renderForm(nullable, { uischema: controlFor("strict"), data: { strict: null } });
    await waitFor(() =>
      expect(form.latestErrors().map((error: { keyword: string }) => error.keyword)).toContain("enum"),
    );
  });
});
