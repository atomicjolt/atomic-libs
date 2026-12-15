import { describe, expect, it, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { JsonForms } from "@jsonforms/react";
import type { JsonSchema, UISchemaElement } from "@jsonforms/core";
import type { ErrorObject } from "ajv";
import { useAtomicForm, UseAtomicFormOptions, UseAtomicFormResult } from "./useAtomicForm.js";
import { fieldError } from "../validation/fieldError.js";

interface Data {
  name?: string;
  email?: string;
}

const schema: JsonSchema = {
  type: "object",
  required: ["name"],
  properties: {
    name: { type: "string", title: "Name" },
    email: { type: "string", title: "Email" },
  },
};

const uischema = {
  type: "VerticalLayout",
  elements: [
    { type: "Control", scope: "#/properties/name" },
    { type: "Control", scope: "#/properties/email" },
  ],
} as UISchemaElement;

function setup(options: Partial<UseAtomicFormOptions<Data>> = {}) {
  const onSubmit = vi.fn();
  let form!: UseAtomicFormResult<Data>;

  function Harness(props: Partial<UseAtomicFormOptions<Data>>) {
    form = useAtomicForm<Data>({ schema, uischema, data: {}, onSubmit, ...options, ...props });
    return <JsonForms {...form.props} />;
  }

  const result = render(<Harness />);
  return {
    onSubmit,
    form: () => form,
    rerender: (props: Partial<UseAtomicFormOptions<Data>>) =>
      result.rerender(<Harness {...props} />),
  };
}

const nameInput = () => screen.getByRole("textbox", { name: /Name/ });

describe("useAtomicForm", () => {
  it("hides errors until a submit is attempted", async () => {
    const { form, onSubmit } = setup();

    expect(form().isValid).toBe(false);
    expect(screen.queryByText("Required")).not.toBeInTheDocument();

    act(() => form().submit());

    expect(onSubmit).not.toHaveBeenCalled();
    expect(await screen.findByText("Required")).toBeInTheDocument();
  });

  it("submits the data when valid", async () => {
    const { form, onSubmit } = setup();

    await userEvent.type(nameInput(), "Ada");
    await waitFor(() => expect(form().isValid).toBe(true));

    act(() => form().submit());

    expect(onSubmit).toHaveBeenCalledWith({ name: "Ada" });
  });

  it("tracks dirty state and resets to the initial data", async () => {
    const { form } = setup({ data: { name: "Ada" } });

    expect(form().isDirty).toBe(false);
    await userEvent.type(nameInput(), "!");
    await waitFor(() => expect(form().isDirty).toBe(true));

    act(() => form().reset());

    expect(nameInput()).toHaveValue("Ada");
    await waitFor(() => expect(form().isDirty).toBe(false));
  });

  it("hides errors again after reset", async () => {
    const { form } = setup();

    act(() => form().submit());
    expect(await screen.findByText("Required")).toBeInTheDocument();

    act(() => form().reset());

    expect(screen.queryByText("Required")).not.toBeInTheDocument();
  });

  describe("schema defaults", () => {
    const withDefault: JsonSchema = {
      type: "object",
      properties: {
        name: { type: "string", title: "Name" },
        subtitle: { type: "string", default: "" },
      },
    };

    it("doesn't write defaults into the caller's data", async () => {
      const initial = { name: "Ada" };
      const { form } = setup({ schema: withDefault, data: initial });

      await waitFor(() => expect(form().data).toEqual({ name: "Ada", subtitle: "" }));
      expect(initial).toEqual({ name: "Ada" });
    });

    it("isn't dirty on a fresh form whose data lacks a defaulted key", async () => {
      const { form } = setup({ schema: withDefault, data: { name: "Ada" } });

      await waitFor(() => expect(form().data).toEqual({ name: "Ada", subtitle: "" }));
      expect(form().isDirty).toBe(false);
    });

    it("resets to the defaulted data without touching the caller's data", async () => {
      const initial = { name: "Ada" };
      const { form } = setup({ schema: withDefault, data: initial });

      await userEvent.type(nameInput(), "!");
      await waitFor(() => expect(form().isDirty).toBe(true));
      act(() => form().reset());

      await waitFor(() => expect(form().data).toEqual({ name: "Ada", subtitle: "" }));
      expect(form().isDirty).toBe(false);
      expect(initial).toEqual({ name: "Ada" });
    });
  });

  describe("showErrors", () => {
    it("is false until a submit is blocked", async () => {
      const { form } = setup();
      expect(form().showErrors).toBe(false);

      act(() => form().submit());

      expect(form().showErrors).toBe(true);
    });

    it("stays false after a valid submit", async () => {
      const { form, onSubmit } = setup({ data: { name: "Ada" } });

      act(() => form().submit());

      expect(onSubmit).toHaveBeenCalled();
      expect(form().showErrors).toBe(false);
    });

    it("stays true once the errors are fixed", async () => {
      const { form } = setup();
      act(() => form().submit());

      await userEvent.type(nameInput(), "Ada");
      await waitFor(() => expect(form().isValid).toBe(true));

      expect(form().showErrors).toBe(true);
    });

    it("is false again after reset", () => {
      const { form } = setup();
      act(() => form().submit());

      act(() => form().reset());

      expect(form().showErrors).toBe(false);
    });
  });

  it("includes errors from validate", async () => {
    const validate = (data: Data) =>
      data.email && !data.email.includes("@") ? [fieldError("email", "Not an email")] : [];
    const { form, onSubmit } = setup({ data: { name: "Ada" }, validate });

    await userEvent.type(screen.getByRole("textbox", { name: "Email" }), "nope");
    await waitFor(() => expect(form().isValid).toBe(false));
    act(() => form().submit());

    expect(onSubmit).not.toHaveBeenCalled();
    expect(await screen.findByText("Not an email")).toBeInTheDocument();
  });

  it("shows server errors until the field changes", async () => {
    const { form, rerender } = setup({ data: { name: "Ada" } });
    const serverErrors: ErrorObject[] = [fieldError("name", "Already taken")];

    rerender({ serverErrors });
    act(() => form().submit());

    expect(await screen.findByText("Already taken")).toBeInTheDocument();
    expect(form().isValid).toBe(false);

    await userEvent.type(nameInput(), "2");

    await waitFor(() => expect(form().isValid).toBe(true));
    expect(screen.queryByText("Already taken")).not.toBeInTheDocument();
  });
  describe("clearedFields", () => {
    it("leaves a cleared field out of the submitted data by default", async () => {
      const { form, onSubmit } = setup({ data: { name: "Ada", email: "a@b.c" } });

      await userEvent.clear(screen.getByRole("textbox", { name: /Email/ }));
      await waitFor(() => expect(form().data.email).toBeUndefined());
      act(() => form().submit());

      expect(onSubmit).toHaveBeenCalledWith({ name: "Ada", email: undefined });
    });

    it('submits a cleared field as an empty value with "empty"', async () => {
      const { form, onSubmit } = setup({ data: { name: "Ada", email: "a@b.c" }, clearedFields: "empty" });

      await userEvent.clear(screen.getByRole("textbox", { name: /Email/ }));
      await waitFor(() => expect(form().data.email).toBeUndefined());
      act(() => form().submit());

      expect(onSubmit).toHaveBeenCalledWith({ name: "Ada", email: "" });
    });

    it("still treats a cleared required field as missing", async () => {
      const { form, onSubmit } = setup({ data: { name: "Ada" }, clearedFields: "empty" });

      await userEvent.clear(nameInput());
      await waitFor(() => expect(form().isValid).toBe(false));
      act(() => form().submit());

      expect(onSubmit).not.toHaveBeenCalled();
    });
  });
});
