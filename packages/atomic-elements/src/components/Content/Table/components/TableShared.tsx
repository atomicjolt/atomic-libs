// Portions of this file are adapted from Table's drag and drop setup (src/Table.tsx) in react-aria-components
// (https://github.com/adobe/react-spectrum).
// Copyright Adobe. All rights reserved.
// Licensed under the Apache License, Version 2.0; see LICENSE-APACHE-2.0 in
// this package. Modified by Atomic Jolt.

import { useRef } from "react";
import { useTable } from "@react-aria/table";
import { ListKeyboardDelegate } from "@react-aria/selection";
import { mergeProps } from "@react-aria/utils";
import type {
  DraggableCollectionState,
  DroppableCollectionState,
} from "react-stately";
import type { DragPreviewRenderer } from "@react-types/shared";

import { TableProps, TableState, TreeGridState } from "../Table.types";
import { StyledTable } from "../Table.styles";
import { useRenderProps } from "@hooks/useRenderProps";
import { useCollectionRenderer } from "@hooks/useCollectionRenderer";
import { DragAndDropContext } from "../../../DragAndDrop/useDragAndDrop";

export interface TableSharedProps<T> extends TableProps<T> {
  state: TableState<T> | TreeGridState<T>;
}

export function TableShared<T extends object>(props: TableSharedProps<T>) {
  const {
    state,
    onRowAction,
    onCellAction,
    className,
    isSticky,
    style,
    hasBottom = false,
    striped,
    dragAndDropHooks,
  } = props;

  const ref = useRef<HTMLTableElement>(null);

  const { gridProps } = useTable(
    {
      ...props,
      onRowAction: (key) => {
        const row = state.collection.getItem(key);
        row?.props?.onAction?.();
        onRowAction?.(key);
      },
      onCellAction: (key) => {
        const cell = state.collection.getItem(key);
        cell?.props?.onAction?.();
        onCellAction?.(key);
      },
    },
    state,
    ref
  );

  if (state.search.column) {
    delete gridProps.onKeyDownCapture;
  }

  // Drag and drop, as react-aria-components' Table does it. Whether the
  // hooks are given mustn't change between renders.
  const { selectionManager } = state;
  const preview = useRef<DragPreviewRenderer>(null);
  let dragState: DraggableCollectionState | undefined;
  let dropState: DroppableCollectionState | undefined;
  let collectionProps = {};
  let isRootDropTarget = false;
  let dragPreview: React.ReactNode = null;

  if (dragAndDropHooks?.useDraggableCollectionState) {
    dragState = dragAndDropHooks.useDraggableCollectionState({
      collection: state.collection,
      selectionManager,
      preview: dragAndDropHooks.renderDragPreview ? preview : undefined,
    });
    dragAndDropHooks.useDraggableCollection!({}, dragState, ref);

    const DragPreview = dragAndDropHooks.DragPreview!;
    if (dragAndDropHooks.renderDragPreview) {
      dragPreview = (
        <DragPreview ref={preview}>
          {dragAndDropHooks.renderDragPreview}
        </DragPreview>
      );
    }
  }

  if (dragAndDropHooks?.useDroppableCollectionState) {
    dropState = dragAndDropHooks.useDroppableCollectionState({
      collection: state.collection,
      selectionManager,
    });

    const keyboardDelegate = new ListKeyboardDelegate({
      collection: state.collection,
      disabledKeys: selectionManager.disabledKeys,
      disabledBehavior: selectionManager.disabledBehavior,
      ref,
    });
    const dropTargetDelegate =
      dragAndDropHooks.dropTargetDelegate ||
      new dragAndDropHooks.ListDropTargetDelegate!(state.collection.rows, ref);

    collectionProps = dragAndDropHooks.useDroppableCollection!(
      { keyboardDelegate, dropTargetDelegate },
      dropState,
      ref
    ).collectionProps;

    isRootDropTarget = dropState.isDropTarget({ type: "root" });
  }

  const renderProps = useRenderProps({
    componentClassName: "aje-table",
    className,
    style,
    selectors: {
      "data-sticky": isSticky,
      "data-has-bottom": hasBottom,
      "data-allows-dragging": !!dragState && !dragState.isDisabled,
      "data-drop-target": isRootDropTarget,
    },
  });

  const { CollectionRenderer } = useCollectionRenderer();

  return (
    <DragAndDropContext.Provider value={{ dragAndDropHooks, dragState, dropState }}>
      <StyledTable
        {...mergeProps(gridProps, collectionProps)}
        {...renderProps}
        data-striped={striped}
        // gridProps carries the id (props.id, or a generated one) that
        // drop indicators label themselves with
        ref={ref}
      >
        <CollectionRenderer collection={state.collection} />
      </StyledTable>
      {dragPreview}
    </DragAndDropContext.Provider>
  );
}
