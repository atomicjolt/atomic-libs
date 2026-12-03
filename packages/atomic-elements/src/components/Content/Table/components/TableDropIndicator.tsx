import { useContext, useRef } from "react";
import { useVisuallyHidden } from "@react-aria/visually-hidden";
import type { ItemDropTarget } from "@react-types/shared";

import { DragAndDropContext } from "../../../DragAndDrop/useDragAndDrop";
import { TableStateContext } from "../Table.context";
import { StyledDropIndicatorRow } from "../Table.styles";

interface TableItemDropIndicatorProps {
  target: ItemDropTarget;
  /** A drop onto the row itself: the indicator only carries the drop
   * target's accessible button, so it takes up no space */
  isHiddenRow?: boolean;
}

/** Where a dragged row will land: a line between rows, or a drop onto a
 * row. Keyboard and screen reader users reach it as a button. */
export function TableItemDropIndicator(props: TableItemDropIndicatorProps) {
  const { target, isHiddenRow = false } = props;
  const state = useContext(TableStateContext)!;
  const { dragAndDropHooks, dropState } = useContext(DragAndDropContext);
  const buttonRef = useRef<HTMLDivElement>(null);
  const { visuallyHiddenProps } = useVisuallyHidden();

  const { dropIndicatorProps, isHidden, isDropTarget } = dragAndDropHooks!
    .useDropIndicator!({ target }, dropState!, buttonRef);

  if (isHidden) return null;

  return (
    <StyledDropIndicatorRow
      role="row"
      className="aje-table__drop-indicator"
      data-drop-target={(isDropTarget && !isHiddenRow) || undefined}
      data-hidden-row={isHiddenRow || undefined}
    >
      <td role="gridcell" colSpan={state.collection.columnCount}>
        <div
          role="button"
          {...visuallyHiddenProps}
          {...dropIndicatorProps}
          ref={buttonRef}
        />
      </td>
    </StyledDropIndicatorRow>
  );
}

/** Renders the drop indicator for a target while it's the current drop
 * target, or for every target while a keyboard or screen reader user drags */
export function useRenderDropIndicator() {
  const { dragAndDropHooks, dropState } = useContext(DragAndDropContext);
  if (!dropState || !dragAndDropHooks?.useDropIndicator) return undefined;

  const isVirtualDragging = dragAndDropHooks.isVirtualDragging?.() ?? false;
  return (target: ItemDropTarget) => {
    if (!isVirtualDragging && !dropState.isDropTarget(target)) return null;
    return dragAndDropHooks.renderDropIndicator ? (
      dragAndDropHooks.renderDropIndicator(target)
    ) : (
      <TableItemDropIndicator
        key={`${String(target.key)}-${target.dropPosition}`}
        target={target}
      />
    );
  };
}
