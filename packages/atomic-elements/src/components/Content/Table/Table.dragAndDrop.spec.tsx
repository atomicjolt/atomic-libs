import { useState } from "react";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Table } from ".";
import { IconButton } from "@components/Buttons/IconButton";
import { useDragAndDrop } from "@components/DragAndDrop/useDragAndDrop";
import type { DroppableCollectionReorderEvent } from "@react-types/shared";

interface Row {
  id: string;
  name: string;
}

const ROWS: Row[] = [
  { id: "a", name: "Alpha" },
  { id: "b", name: "Bravo" },
  { id: "c", name: "Charlie" },
];

function moved(rows: Row[], event: DroppableCollectionReorderEvent): Row[] {
  const dragged = rows.filter((row) => event.keys.has(row.id));
  const rest = rows.filter((row) => !event.keys.has(row.id));
  const index = rest.findIndex((row) => row.id === event.target.key);
  const at = event.target.dropPosition === "before" ? index : index + 1;
  return [...rest.slice(0, at), ...dragged, ...rest.slice(at)];
}

function ReorderableTable(props: {
  onReorder?: (event: DroppableCollectionReorderEvent) => void;
}) {
  const [rows, setRows] = useState(ROWS);
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
    onReorder: (event) => {
      props.onReorder?.(event);
      setRows((current) => moved(current, event));
    },
  });

  return (
    <Table aria-label="Reorderable" dragAndDropHooks={dragAndDropHooks}>
      <Table.Header>
        <Table.Column id="drag" aria-label="Order">
          {""}
        </Table.Column>
        <Table.Column id="name" isRowHeader>
          Name
        </Table.Column>
      </Table.Header>
      <Table.Body items={rows}>
        {(row) => (
          <Table.Row id={row.id}>
            <Table.Cell>
              <IconButton
                slot="drag"
                icon="drag_indicator"
                aria-label={`Drag ${row.name}`}
              />
            </Table.Cell>
            <Table.Cell>{row.name}</Table.Cell>
          </Table.Row>
        )}
      </Table.Body>
    </Table>
  );
}

function rowNames() {
  return screen.getAllByRole("rowheader").map((cell) => cell.textContent);
}

describe("Table drag and drop", () => {
  it("gives each row a drag button", () => {
    render(<ReorderableTable />);

    const row = screen.getByRole("rowheader", { name: "Alpha" }).closest("tr")!;
    expect(
      within(row).getByRole("button", { name: /Drag/ })
    ).toBeInTheDocument();
    expect(screen.getByRole("grid")).toHaveAttribute("data-allows-dragging");
  });

  it("reorders rows with the keyboard", async () => {
    const onReorder = vi.fn();
    const user = userEvent.setup();
    render(<ReorderableTable onReorder={onReorder} />);

    const dragButton = within(
      screen.getByRole("rowheader", { name: "Alpha" }).closest("tr")!
    ).getByRole("button", { name: /Drag/ });

    await user.click(dragButton);
    await act(async () => {
      dragButton.focus();
    });
    await user.keyboard("{Enter}");

    // Keyboard dragging shows every place the row can go
    const targets = await screen.findAllByRole("button", { name: /Insert/ });
    expect(targets.length).toBeGreaterThan(0);

    const afterBravo = screen.getByRole("button", {
      name: "Insert between Bravo and Charlie",
    });
    await act(async () => {
      afterBravo.focus();
    });
    await user.keyboard("{Enter}");

    expect(onReorder).toHaveBeenCalledTimes(1);
    const event = onReorder.mock.calls[0][0] as DroppableCollectionReorderEvent;
    expect([...event.keys]).toEqual(["a"]);
    expect(event.target).toMatchObject({ key: "c", dropPosition: "before" });
    expect(rowNames()).toEqual(["Bravo", "Alpha", "Charlie"]);
  });

  it("renders no drop indicators until a row is dragged", () => {
    render(<ReorderableTable />);

    expect(
      screen.queryByRole("button", { name: /Insert/ })
    ).not.toBeInTheDocument();
    expect(rowNames()).toEqual(["Alpha", "Bravo", "Charlie"]);
  });
});

describe("Table.Row", () => {
  it("forwards its ref to the row element", () => {
    let row: HTMLTableRowElement | null = null;
    render(
      <Table aria-label="Refs">
        <Table.Header>
          <Table.Column isRowHeader>Name</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row
            id="a"
            ref={(element) => {
              row = element;
            }}
          >
            <Table.Cell>Alpha</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    );

    expect(row).toBeInstanceOf(HTMLTableRowElement);
    expect(row!.textContent).toContain("Alpha");
  });
});
