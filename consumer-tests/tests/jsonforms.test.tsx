import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { JsonForms } from "@jsonforms/react";
import { ElementsProvider } from "@atomicjolt/atomic-elements";
import { atomicCells, atomicRenderers, createAtomicAjv } from "@atomicjolt/jsonforms";
import { mockFn } from "./mockFn";

const schema = {
  type: "object",
  properties: {
    name: { type: "string", title: "Name" },
    color: { type: "string", title: "Color", enum: ["Red", "Blue"] },
  },
};

describe("@atomicjolt/jsonforms", () => {
  it("renders controls from a schema and reports changes", async () => {
    const onChange = mockFn();
    render(
      <ElementsProvider>
        <JsonForms
          schema={schema}
          data={{}}
          renderers={atomicRenderers}
          cells={atomicCells}
          ajv={createAtomicAjv()}
          onChange={onChange}
        />
      </ElementsProvider>
    );

    expect(screen.getByRole("button", { name: /Color/ })).toBeInTheDocument();
    await userEvent.type(screen.getByRole("textbox", { name: "Name" }), "Ada");

    await waitFor(() => expect(onChange.mock.lastCall?.[0].data).toEqual({ name: "Ada" }));
  });
});
