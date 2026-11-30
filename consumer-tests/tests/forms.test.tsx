import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ElementsProvider } from "@atomicjolt/atomic-elements";
import { Form } from "@atomicjolt/forms";
import { mockFn } from "./mockFn";

describe("@atomicjolt/forms", () => {
  it("submits the entered values", async () => {
    const onSubmit = mockFn();
    render(
      <ElementsProvider>
        <Form onSubmit={onSubmit}>
          <Form.TextInput name="name" label="Name" isRequired="Name is required" />
          <Form.SubmitButton>Submit</Form.SubmitButton>
        </Form>
      </ElementsProvider>
    );

    await userEvent.type(screen.getByRole("textbox", { name: /Name/ }), "Ada");
    await userEvent.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit.mock.calls[0][0]).toEqual({ name: "Ada" });
  });

  it("blocks submit and shows the validation message", async () => {
    const onSubmit = mockFn();
    render(
      <ElementsProvider>
        <Form onSubmit={onSubmit}>
          <Form.TextInput name="name" label="Name" isRequired="Name is required" />
          <Form.SubmitButton>Submit</Form.SubmitButton>
        </Form>
      </ElementsProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(await screen.findByText("Name is required")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
