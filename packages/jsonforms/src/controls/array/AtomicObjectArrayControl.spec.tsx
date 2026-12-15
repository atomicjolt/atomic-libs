import type { JsonSchema } from "@jsonforms/core";
import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { controlFor, renderForm } from "../../testing/renderForm.js";

const schema: JsonSchema = {
  type: "object",
  properties: {
    urls: { type: "array", title: "Redirect URLs", items: { type: "string" } },
    contacts: {
      type: "array",
      title: "Contacts",
      items: {
        type: "object",
        properties: {
          name: { type: "string", title: "Name" },
          email: { type: "string", title: "Email" },
        },
      },
    },
    states: { type: "array", title: "States", items: { type: "string", enum: ["UT", "ID"] } },
    tags: { type: "array", title: "Tags", minItems: 1, items: { type: "string" } },
  },
};

describe("AtomicObjectArrayControl", () => {
  it("renders an object item's fields, generated from the item schema", async () => {
    const form = renderForm(schema, {
      uischema: controlFor("contacts"),
      data: { contacts: [{ name: "Ada", email: "ada@example.com" }] },
    });

    const item = screen.getByRole("group", { name: "Contacts 1" });
    expect(within(item).getByRole("textbox", { name: "Name" })).toHaveValue("Ada");

    await userEvent.type(within(item).getByRole("textbox", { name: "Email" }), "m");
    await waitFor(() =>
      expect(form.latestData()).toEqual({ contacts: [{ name: "Ada", email: "ada@example.comm" }] }),
    );
  });

  it("lays out an object item with options.detail", () => {
    const detail = {
      type: "HorizontalLayout",
      elements: [{ type: "Control", scope: "#/properties/email", label: "Work email" }],
    };
    renderForm(schema, {
      uischema: controlFor("contacts", { detail }),
      data: { contacts: [{ name: "Ada", email: "ada@example.com" }] },
    });

    const item = screen.getByRole("group", { name: "Contacts 1" });
    expect(within(item).getByRole("textbox", { name: "Work email" })).toHaveValue("ada@example.com");
    expect(within(item).queryByRole("textbox", { name: "Name" })).not.toBeInTheDocument();
  });

  it("adds an empty object item", async () => {
    const form = renderForm(schema, { uischema: controlFor("contacts") });

    await userEvent.click(screen.getByRole("button", { name: "Add Contacts" }));

    expect(await screen.findByRole("group", { name: "Contacts 1" })).toBeInTheDocument();
    await waitFor(() => expect(form.latestData().contacts).toEqual([{}]));
  });

  it("names object items with the item schema's title", () => {
    const titled: JsonSchema = {
      type: "object",
      properties: {
        deployments: {
          type: "array",
          title: "Deployments",
          items: { type: "object", title: "Deployment", properties: { id: { type: "string", title: "ID" } } },
        },
      },
    };
    renderForm(titled, { uischema: controlFor("deployments"), data: { deployments: [{ id: "a" }] } });

    const item = screen.getByRole("group", { name: "Deployment 1" });
    expect(within(item).getByRole("button", { name: "Remove Deployment 1" })).toBeInTheDocument();
    // The name is for screen readers; the card shows no title.
    expect(within(item).queryByText("Deployment 1")).not.toBeInTheDocument();
  });
});
