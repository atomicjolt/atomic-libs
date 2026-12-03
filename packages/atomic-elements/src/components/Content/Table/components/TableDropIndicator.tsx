// Portions of this file are adapted from Table's drop indicators
// (src/Table.tsx) and useRenderDropIndicator (src/DragAndDrop.tsx) in
// react-aria-components (https://github.com/adobe/react-spectrum).
// Copyright 2024 Adobe. All rights reserved.
// Licensed under the Apache License, Version 2.0; see LICENSE-APACHE-2.0 in
// this package. Modified by Atomic Jolt.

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
  /** Extra content from `renderDropIndicator` */
  children?: React.ReactNode;
}

/** Where a dragged row will land: a line between rows, or a drop onto a
 * row. Keyboard and screen reader users reach it as a button. */
export function TableItemDropIndicator(props: TableItemDropIndicatorProps) {
  const { target, isHiddenRow = false, children } = props;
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
        {children}
      </td>
    </StyledDropIndicatorRow>
  );
}

/** A drop onto the table as a whole, such as an empty table. It takes up no
 * space: keyboard and screen reader users reach it as a button. */
export function TableRootDropIndicator() {
  const state = useContext(TableStateContext)!;
  const { dragAndDropHooks, dropState } = useContext(DragAndDropContext);
  const buttonRef = useRef<HTMLDivElement>(null);
  const { visuallyHiddenProps } = useVisuallyHidden();

  const { dropIndicatorProps } = dragAndDropHooks!.useDropIndicator!(
    { target: { type: "root" } },
    dropState!,
    buttonRef
  );
  const isDropTarget = dropState!.isDropTarget({ type: "root" });

  if (!isDropTarget && dropIndicatorProps["aria-hidden"]) return null;

  return (
    <StyledDropIndicatorRow
      role="row"
      className="aje-table__drop-indicator"
      aria-hidden={dropIndicatorProps["aria-hidden"]}
      data-hidden-row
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
    return (
      <TableItemDropIndicator
        key={`${String(target.key)}-${target.dropPosition}`}
        target={target}
      >
        {dragAndDropHooks.renderDropIndicator?.(target)}
      </TableItemDropIndicator>
    );
  };
}
