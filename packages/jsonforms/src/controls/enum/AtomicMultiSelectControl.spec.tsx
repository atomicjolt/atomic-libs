import type { JsonSchema } from "@jsonforms/core";
import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { controlFor, renderForm } from "../../testing/renderForm.js";

const schema: JsonSchema = {
  type: "object",
  properties: {
    tags: {
      type: "array",
      title: "Tags",
      uniqueItems: true,
      items: { type: "string", enum: ["news", "travel", "gaming"] },
    },
  },
};

describe("AtomicMultiSelectControl", () => {
  it("adds and removes values", async () => {
    const form = renderForm(schema, { uischema: controlFor("tags"), data: { tags: ["news"] } });

    await userEvent.click(screen.getByRole("button", { name: /Tags/ }));
    const listbox = await screen.findByRole("listbox");
    await userEvent.click(within(listbox).getByRole("option", { name: "gaming" }));
    await waitFor(() => expect(form.latestData()).toEqual({ tags: ["news", "gaming"] }));

    await userEvent.click(within(listbox).getByRole("option", { name: "news" }));
    await userEvent.click(within(listbox).getByRole("option", { name: "gaming" }));
    await waitFor(() => expect(form.latestData()).toEqual({ tags: undefined }));
  });
  it("renders an array of choices without uniqueItems as a multi-select", async () => {
    const loose: JsonSchema = {
      type: "object",
      properties: {
        states: { type: "array", title: "States", items: { type: "string", enum: ["UT", "ID"] } },
      },
    };

    renderForm(loose, { uischema: controlFor("states"), data: { states: ["UT"] } });

    await userEvent.click(screen.getByRole("button", { name: /States/ }));
    const listbox = await screen.findByRole("listbox");
    expect(within(listbox).getByRole("option", { name: "UT" })).toHaveAttribute("aria-selected", "true");
  });

  it("renders a oneOf-items array without uniqueItems as a multi-select", async () => {
    const loose: JsonSchema = {
      type: "object",
      properties: {
        levels: { type: "array", title: "Levels", items: { oneOf: [{ const: 1, title: "Low" }] } },
      },
    };

    renderForm(loose, { uischema: controlFor("levels"), data: { levels: [1] } });

    await userEvent.click(screen.getByRole("button", { name: /Levels/ }));
    const listbox = await screen.findByRole("listbox");
    expect(within(listbox).getByRole("option", { name: "Low" })).toHaveAttribute("aria-selected", "true");
  });
});
