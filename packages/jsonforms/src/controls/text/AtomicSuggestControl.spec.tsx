import { describe, expect, it } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { JsonSchema } from "@jsonforms/core";
import { controlFor, renderForm } from "../../testing/renderForm.js";

const schema: JsonSchema = {
  type: "object",
  properties: {
    iss: { type: "string", title: "Issuer", description: "The platform's issuer" },
    color: { type: "string", title: "Color", enum: ["red", "green"] },
    due: { type: "string", title: "Due", format: "date" },
  },
};

const suggest = ["https://canvas.instructure.com", "https://schoology.schoology.com"];
const issuer = () => screen.getByRole("combobox", { name: "Issuer" });

describe("AtomicSuggestControl", () => {
  it("renders options.suggest as a combobox with the value and description", () => {
    renderForm(schema, {
      uischema: controlFor("iss", { suggest }),
      data: { iss: "https://example.com" },
    });

    expect(issuer()).toHaveValue("https://example.com");
    // ComboBox also renders a hidden copy inside a <template>, so skip that one.
    const descriptions = screen.getAllByText("The platform's issuer");
    expect(descriptions.filter((el) => !el.closest("template"))).toHaveLength(1);
  });

  it("filters the suggestions and stores the one picked", async () => {
    const form = renderForm(schema, { uischema: controlFor("iss", { suggest }) });

    await userEvent.type(issuer(), "canvas");
    expect(screen.queryByRole("option", { name: suggest[1] })).not.toBeInTheDocument();
    await userEvent.click(await screen.findByRole("option", { name: suggest[0] }));

    await waitFor(() => expect(form.latestData()).toEqual({ iss: suggest[0] }));
  });

  it("stores text that isn't a suggestion", async () => {
    const form = renderForm(schema, { uischema: controlFor("iss", { suggest }) });

    await userEvent.type(issuer(), "https://example.com");
    await userEvent.tab();

    await waitFor(() => expect(form.latestData()).toEqual({ iss: "https://example.com" }));
    expect(issuer()).toHaveValue("https://example.com");
  });

  it("removes the key when cleared", async () => {
    const form = renderForm(schema, {
      uischema: controlFor("iss", { suggest }),
      data: { iss: suggest[0] },
    });

    await userEvent.clear(issuer());
    await userEvent.tab();

    await waitFor(() => expect(JSON.stringify(form.latestData())).toBe("{}"));
  });

  it("is read-only in a readonly form", () => {
    renderForm(schema, {
      uischema: controlFor("iss", { suggest }),
      data: { iss: suggest[0] },
      readonly: true,
    });
    expect(issuer()).toHaveAttribute("readonly");
  });

  it("can't be changed through its list in a readonly form", async () => {
    const form = renderForm(schema, {
      uischema: controlFor("iss", { suggest }),
      data: { iss: suggest[0] },
      readonly: true,
    });

    expect(screen.getByRole("button")).toBeDisabled();
    issuer().focus();
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{Alt>}{ArrowDown}{/Alt}");

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(form.latestData()).toEqual({ iss: suggest[0] });
  });

  it("is a plain text input without options.suggest", () => {
    renderForm(schema, { uischema: controlFor("iss") });
    expect(screen.getByRole("textbox", { name: "Issuer" })).toBeInTheDocument();
  });

  it("leaves options.multi to the textarea", () => {
    renderForm(schema, { uischema: controlFor("iss", { multi: true, suggest }) });
    expect(screen.queryByRole("combobox", { name: "Issuer" })).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Issuer" }).tagName).toBe("TEXTAREA");
  });

  it('leaves options.format: "textarea" to the textarea', () => {
    renderForm(schema, { uischema: controlFor("iss", { format: "textarea", suggest }) });
    expect(screen.queryByRole("combobox", { name: "Issuer" })).not.toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Issuer" }).tagName).toBe("TEXTAREA");
  });

  it("leaves enum fields to the select controls", () => {
    renderForm(schema, { uischema: controlFor("color", { suggest: ["blue"] }) });
    expect(screen.queryByRole("combobox", { name: "Color" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Color/ })).toBeInTheDocument();
  });

  it("leaves date fields to the date controls", () => {
    renderForm(schema, { uischema: controlFor("due", { suggest: ["2026-01-01"] }) });
    expect(screen.queryByRole("combobox", { name: "Due" })).not.toBeInTheDocument();
  });
});
