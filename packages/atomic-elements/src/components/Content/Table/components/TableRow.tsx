import { forwardRef, useContext } from "react";
import { filterDOMProps, mergeProps, useObjectRef } from "@react-aria/utils";
import { useTableRow, useTableSelectionCheckbox } from "@react-aria/table";
import { Collection, createBranchComponent } from "@react-aria/collections";
import { Node } from "react-stately";

import { DomProps, RenderStyleProps } from "../../../../types";
import { useFocusRing } from "@hooks/useFocusRing";
import { ButtonContext } from "@components/Buttons/Button/Button.context";
import { DragAndDropContext } from "../../../DragAndDrop/useDragAndDrop";
import { TableItemDropIndicator } from "./TableDropIndicator";
import { useRenderProps } from "@hooks/useRenderProps";
import { useCollectionRenderer } from "@hooks/useCollectionRenderer";
import { DEFAULT_SLOT } from "@hooks/useSlottedContext";
import { CheckBox, CheckBoxContext } from "@components/Inputs/CheckBox";
import { TableStateContext } from "../Table.context";
import { StyledRow } from "../Table.styles";
import { TableCell } from "./TableCell";
import { useTableOptions } from "../hooks/useTableOptions";

export interface TableRowProps<T> extends RenderStyleProps<never>, DomProps {
  /** Callback when a user clicks on or otherwise interacts with the cell */
  onAction?: () => void;
  children?:
    | React.ReactNode
    | React.ReactNode[]
    | ((column: T) => React.ReactNode);
  columns?: T[];
  dependencies?: any[];
}

export const TableRow = createBranchComponent(
  "item",
  function TableRow<T extends object>(
    props: TableRowProps<T>,
    forwardedRef: React.ForwardedRef<HTMLTableRowElement>,
    row: Node<T>
  ) {
    const state = useContext(TableStateContext)!;
    const { dragAndDropHooks, dragState, dropState } =
      useContext(DragAndDropContext);
    const ref = useObjectRef(forwardedRef);
    const { rowProps, ...states } = useTableRow(
      { node: row, shouldSelectOnPressUp: !!dragState },
      state,
      ref
    );
    const { checkboxProps } = useTableSelectionCheckbox(
      { key: row.key },
      state
    );
    const { focusProps } = useFocusRing();

    // The row drags by its drag button, so keyboard and screen reader
    // users can drag it too
    const draggableItem =
      dragState && dragAndDropHooks?.useDraggableItem
        ? dragAndDropHooks.useDraggableItem(
            { key: row.key, hasDragButton: true },
            dragState
          )
        : undefined;
    const isDragging = dragState?.isDragging(row.key);

    const renderProps = useRenderProps({
      componentClassName: "aje-table__row",
      ...props,
      selectors: {
        "data-selected": states.isSelected,
        "data-dragging": isDragging,
      },
    });

    const { CollectionBranchRenderer } = useCollectionRenderer();

    const content = (
      <CheckBoxContext.Provider
        value={{
          slots: {
            [DEFAULT_SLOT]: {},
            selection: checkboxProps,
          },
        }}
      >
        {dropState && dragAndDropHooks?.useDropIndicator && (
          <TableItemDropIndicator
            target={{ type: "item", key: row.key, dropPosition: "on" }}
            isHiddenRow
          />
        )}
        <StyledRow
          {...mergeProps(
            rowProps,
            focusProps,
            renderProps,
            draggableItem?.dragProps
          )}
          {...filterDOMProps(props)}
          ref={ref}
          id={props.id}
          data-drop-target={
            dropState?.isDropTarget({
              type: "item",
              key: row.key,
              dropPosition: "on",
            }) || undefined
          }
        >
          <CollectionBranchRenderer
            collection={state.collection}
            parent={row}
          />
        </StyledRow>
      </CheckBoxContext.Provider>
    );

    if (!draggableItem) return content;

    return (
      <ButtonContext.Provider
        value={{
          slots: {
            [DEFAULT_SLOT]: {},
            drag: {
              ...draggableItem.dragButtonProps,
              variant: "ghost",
              // The pointer drags the row itself: a button inside it can
              // swallow the gesture (Firefox won't start a drag from one).
              // Keyboard and screen reader users still reach the button.
              style: { pointerEvents: "none" },
            },
          },
        }}
      >
        {content}
      </ButtonContext.Provider>
    );
  },
  (props) => (
    <Collection
      items={props.columns}
      idScope={props.id}
      dependencies={props.dependencies}
    >
      {props.children}
    </Collection>
  )
);

function TableRowWrapperInner<T extends object>(
  props: TableRowProps<T>,
  ref: React.ForwardedRef<HTMLTableRowElement>
) {
  const { selectionMode } = useTableOptions();

  return (
    <TableRow {...props} ref={ref}>
      {["multiple", "single"].includes(selectionMode ?? "") && (
        <TableCell>
          <CheckBox slot="selection" />
        </TableCell>
      )}
      <Collection items={props.columns}>{props.children}</Collection>
    </TableRow>
  );
}

/** A table row. Forwards its ref to the `<tr>`. */
export const TableRowWrapper = forwardRef(TableRowWrapperInner) as <
  T extends object,
>(
  props: TableRowProps<T> & React.RefAttributes<HTMLTableRowElement>
) => React.ReactElement | null;
