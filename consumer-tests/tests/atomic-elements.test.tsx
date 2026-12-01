import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button, CustomSelect, ElementsProvider, Item, TextInput } from "@atomicjolt/atomic-elements";
import { mockFn } from "./mockFn";

describe("@atomicjolt/atomic-elements", () => {
  it("renders and handles a button press", async () => {
    const onPress = mockFn();
    render(
      <ElementsProvider>
        <Button onPress={onPress}>Save</Button>
      </ElementsProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("renders a labelled text input", async () => {
    render(
      <ElementsProvider>
        <TextInput label="Name" />
      </ElementsProvider>
    );

    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "Ada");

    expect(screen.getByRole("textbox", { name: "Name" })).toHaveValue("Ada");
  });

  it("opens a select and picks an option", async () => {
    render(
      <ElementsProvider>
        <CustomSelect label="Color">
          <Item id="red">Red</Item>
          <Item id="blue">Blue</Item>
        </CustomSelect>
      </ElementsProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: /Color/ }));
    await userEvent.click(within(await screen.findByRole("listbox")).getByRole("option", { name: "Blue" }));

    expect(screen.getByRole("button", { name: /Color/ })).toHaveTextContent("Blue");
  });
});

