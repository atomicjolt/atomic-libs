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

describe("AtomicArrayControl", () => {
  it("renders each item of a scalar array as its own input, named by position", () => {
    renderForm(schema, { uischema: controlFor("urls"), data: { urls: ["https://a", "https://b"] } });

    expect(screen.getByRole("group", { name: "Redirect URLs" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Redirect URLs 1" })).toHaveValue("https://a");
    expect(screen.getByRole("textbox", { name: "Redirect URLs 2" })).toHaveValue("https://b");
  });

  it("edits an item", async () => {
    const form = renderForm(schema, { uischema: controlFor("urls"), data: { urls: ["https://a"] } });

    await userEvent.type(screen.getByRole("textbox", { name: "Redirect URLs 1" }), "x");

    await waitFor(() => expect(form.latestData()).toEqual({ urls: ["https://ax"] }));
  });

  it("adds an item", async () => {
    const form = renderForm(schema, { uischema: controlFor("urls"), data: { urls: ["https://a"] } });

    await userEvent.click(screen.getByRole("button", { name: "Add Redirect URLs" }));

    expect(await screen.findByRole("textbox", { name: "Redirect URLs 2" })).toBeInTheDocument();
    await waitFor(() => expect(form.latestData().urls).toHaveLength(2));
  });

  it("adds the first item to an empty array, which says it's empty", async () => {
    const form = renderForm(schema, { uischema: controlFor("urls") });

    expect(screen.getByText("None yet. Use + to add one.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add Redirect URLs" }));

    await waitFor(() => expect(form.latestData().urls).toHaveLength(1));
    expect(screen.queryByText("None yet. Use + to add one.")).not.toBeInTheDocument();
  });

  it("removes an item", async () => {
    const form = renderForm(schema, { uischema: controlFor("urls"), data: { urls: ["https://a", "https://b"] } });

    await userEvent.click(screen.getByRole("button", { name: "Remove Redirect URLs 1" }));

    await waitFor(() => expect(form.latestData()).toEqual({ urls: ["https://b"] }));
  });

  it("moves items up and down", async () => {
    const form = renderForm(schema, { uischema: controlFor("urls"), data: { urls: ["a", "b", "c"] } });

    await userEvent.click(screen.getByRole("button", { name: "Move Redirect URLs 3 up" }));
    await waitFor(() => expect(form.latestData()).toEqual({ urls: ["a", "c", "b"] }));

    await userEvent.click(screen.getByRole("button", { name: "Move Redirect URLs 1 down" }));
    await waitFor(() => expect(form.latestData()).toEqual({ urls: ["c", "a", "b"] }));
  });

  it("can't move the first item up or the last one down", () => {
    renderForm(schema, { uischema: controlFor("urls"), data: { urls: ["a", "b"] } });

    expect(screen.getByRole("button", { name: "Move Redirect URLs 1 up" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Move Redirect URLs 2 down" })).toBeDisabled();
  });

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

  it("renders an array of choices one select per item with options.format: \"list\"", () => {
    renderForm(schema, { uischema: controlFor("states", { format: "list" }), data: { states: ["UT", "ID"] } });

    // A select's name is its value, then its label.
    expect(screen.getByRole("button", { name: "UT States 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "ID States 2" })).toBeInTheDocument();
  });

  it("has no add, remove or move buttons in a readonly form", () => {
    renderForm(schema, { uischema: controlFor("urls"), data: { urls: ["a"] }, readonly: true });

    expect(screen.queryByRole("button", { name: /Add|Remove|Move/ })).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Redirect URLs 1" })).toHaveAttribute("readonly");
  });

  it("shows the array's own errors", () => {
    renderForm(schema, { uischema: controlFor("tags"), data: { tags: [] } });

    expect(screen.getByText(/at least 1/i)).toBeInTheDocument();
  });

  it("uses options.props.label for the label", () => {
    renderForm(schema, {
      uischema: controlFor("urls", { props: { label: "Allowed redirects" } }),
      data: { urls: ["a"] },
    });

    expect(screen.getByRole("group", { name: "Allowed redirects" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Allowed redirects 1" })).toBeInTheDocument();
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

  it("shows the label as a heading", () => {
    renderForm(schema, { uischema: controlFor("urls"), data: { urls: [] } });
    expect(screen.getByRole("heading", { name: "Redirect URLs", level: 3 })).toBeInTheDocument();
  });

  it("says the list is empty without inviting an add in a readonly form", () => {
    renderForm(schema, { uischema: controlFor("urls"), readonly: true });
    expect(screen.getByText("None")).toBeInTheDocument();
  });
});
