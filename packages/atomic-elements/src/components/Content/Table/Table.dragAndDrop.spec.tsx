import { JSX, useState } from "react";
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
  // Find the boundary in the original rows, since the target can be one of
  // the dragged rows (dropping right next to itself)
  const index = rows.findIndex((row) => row.id === event.target.key);
  const boundary = event.target.dropPosition === "before" ? index : index + 1;
  const dragged = rows.filter((row) => event.keys.has(row.id));
  const rest = rows.filter((row) => !event.keys.has(row.id));
  const at = rows
    .slice(0, boundary)
    .filter((row) => !event.keys.has(row.id)).length;
  return [...rest.slice(0, at), ...dragged, ...rest.slice(at)];
}

function ReorderableTable(props: {
  onReorder?: (event: DroppableCollectionReorderEvent) => void;
  renderDropIndicator?: () => JSX.Element;
}) {
  const [rows, setRows] = useState(ROWS);
  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
    onReorder: (event) => {
      props.onReorder?.(event);
      setRows((current) => moved(current, event));
    },
    renderDropIndicator: props.renderDropIndicator,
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

function EmptyDropTable(props: { onRootDrop: () => void }) {
  const { dragAndDropHooks } = useDragAndDrop({
    onRootDrop: props.onRootDrop,
  });

  return (
    <Table aria-label="Drop here" dragAndDropHooks={dragAndDropHooks}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
      </Table.Header>
      <Table.Body items={[] as Row[]}>
        {(row) => (
          <Table.Row id={row.id}>
            <Table.Cell>{row.name}</Table.Cell>
          </Table.Row>
        )}
      </Table.Body>
    </Table>
  );
}

// The keyboard path: focus the row, → to its drag button, Enter
async function startKeyboardDrag(name: string) {
  const row = screen.getByRole("rowheader", { name }).closest("tr")!;
  await act(async () => {
    row.focus();
  });
  await userEvent.keyboard("{ArrowRight}");
  expect(document.activeElement).toHaveAccessibleName(`Drag ${name}`);
  await userEvent.keyboard("{Enter}");
}

function rowNames() {
  return screen.getAllByRole("rowheader").map((cell) => cell.textContent);
}

describe("moved", () => {
  it("leaves a row in place when dropped right next to itself", () => {
    const keys = new Set(["b"]);
    const at = (key: string, dropPosition: "before" | "after") =>
      moved(ROWS, {
        type: "reorder",
        keys,
        target: { type: "item", key, dropPosition },
        dropOperation: "move",
      } as DroppableCollectionReorderEvent).map((row) => row.id);

    expect(at("b", "before")).toEqual(["a", "b", "c"]);
    expect(at("b", "after")).toEqual(["a", "b", "c"]);
    expect(at("c", "after")).toEqual(["a", "c", "b"]);
    expect(at("a", "before")).toEqual(["b", "a", "c"]);
  });
});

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

    await startKeyboardDrag("Alpha");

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

  it("leaves pointer drags to the row, not the drag button", () => {
    render(<ReorderableTable />);

    const dragButton = screen.getAllByRole("button", { name: /Drag/ })[0];
    expect(dragButton).toHaveStyle({ pointerEvents: "none" });
  });

  it("keeps the accessible drop button around custom indicator content", async () => {
    render(
      <ReorderableTable
        renderDropIndicator={() => <span data-testid="custom-indicator" />}
      />
    );

    await startKeyboardDrag("Alpha");

    const target = await screen.findByRole("button", {
      name: "Insert between Bravo and Charlie",
    });
    expect(
      within(target.closest("tr")!).getByTestId("custom-indicator")
    ).toBeInTheDocument();

    // End the drag so it doesn't leak into later tests
    await userEvent.keyboard("{Escape}");
  });

  it("drops onto an empty table", async () => {
    const onRootDrop = vi.fn();
    render(
      <>
        <ReorderableTable />
        <EmptyDropTable onRootDrop={onRootDrop} />
      </>
    );

    await startKeyboardDrag("Alpha");

    const dropOn = await screen.findByRole("button", {
      name: /Drop on Drop here/,
    });
    await act(async () => {
      dropOn.focus();
    });
    await userEvent.keyboard("{Enter}");

    expect(onRootDrop).toHaveBeenCalledTimes(1);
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
