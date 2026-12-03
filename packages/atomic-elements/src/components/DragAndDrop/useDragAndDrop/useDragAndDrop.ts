// Portions of this file are adapted from useDragAndDrop (src/useDragAndDrop.tsx) in react-aria-components
// (https://github.com/adobe/react-spectrum).
// Copyright 2022 Adobe. All rights reserved.
// Licensed under the Apache License, Version 2.0; see LICENSE-APACHE-2.0 in
// this package. Modified by Atomic Jolt.

import { JSX, useMemo } from "react";
import {
  DragPreview,
  DraggableCollectionOptions,
  DraggableItemProps,
  DraggableItemResult,
  DropIndicatorAria,
  DropIndicatorProps as AriaDropIndicatorProps,
  DroppableCollectionOptions,
  DroppableCollectionResult,
  DroppableItemOptions,
  DroppableItemResult,
  isVirtualDragging,
  ListDropTargetDelegate,
  useDraggableCollection,
  useDraggableItem,
  useDropIndicator,
  useDroppableCollection,
  useDroppableItem,
} from "@react-aria/dnd";
import {
  DraggableCollectionState,
  DraggableCollectionStateOptions,
  DroppableCollectionState,
  DroppableCollectionStateOptions,
  useDraggableCollectionState,
  useDroppableCollectionState,
} from "react-stately";
import {
  DraggableCollectionProps,
  DragItem,
  DroppableCollectionProps,
  DropTarget,
  DropTargetDelegate,
  Key,
  RefObject,
} from "@react-types/shared";

type DraggableCollectionStateOpts = Omit<
  DraggableCollectionStateOptions,
  "getItems"
>;

interface DragHooks {
  useDraggableCollectionState?: (
    props: DraggableCollectionStateOpts
  ) => DraggableCollectionState;
  useDraggableCollection?: (
    props: DraggableCollectionOptions,
    state: DraggableCollectionState,
    ref: RefObject<HTMLElement | null>
  ) => void;
  useDraggableItem?: (
    props: DraggableItemProps,
    state: DraggableCollectionState
  ) => DraggableItemResult;
  DragPreview?: typeof DragPreview;
  renderDragPreview?: (items: DragItem[]) => JSX.Element;
  isVirtualDragging?: () => boolean;
}

interface DropHooks {
  useDroppableCollectionState?: (
    props: DroppableCollectionStateOptions
  ) => DroppableCollectionState;
  useDroppableCollection?: (
    props: DroppableCollectionOptions,
    state: DroppableCollectionState,
    ref: RefObject<HTMLElement | null>
  ) => DroppableCollectionResult;
  useDroppableItem?: (
    options: DroppableItemOptions,
    state: DroppableCollectionState,
    ref: RefObject<HTMLElement | null>
  ) => DroppableItemResult;
  useDropIndicator?: (
    props: AriaDropIndicatorProps,
    state: DroppableCollectionState,
    ref: RefObject<HTMLElement | null>
  ) => DropIndicatorAria;
  renderDropIndicator?: (target: DropTarget) => JSX.Element;
  dropTargetDelegate?: DropTargetDelegate;
  ListDropTargetDelegate?: typeof ListDropTargetDelegate;
}

export type DragAndDropHooks = DragHooks & DropHooks;

export interface DragAndDrop {
  /** Drag and drop hooks for the collection component */
  dragAndDropHooks: DragAndDropHooks;
}

export interface DragAndDropOptions
  extends Omit<DraggableCollectionProps, "preview" | "getItems">,
    DroppableCollectionProps {
  /** Returns the items being dragged. Without it, the collection's items
   * can't be dragged. */
  getItems?: (keys: Set<Key>) => DragItem[];
  /** Renders the preview shown under the pointer while dragging. By default,
   * the browser shows a copy of the dragged element. */
  renderDragPreview?: (items: DragItem[]) => JSX.Element;
  /** Renders extra content, such as a label, inside the indicator shown
   * where a drop will land. The indicator keeps its accessible button. */
  renderDropIndicator?: (target: DropTarget) => JSX.Element;
  /** Provides drop targets for pointer coordinates within the collection */
  dropTargetDelegate?: DropTargetDelegate;
  /** Whether drag and drop is disabled */
  isDisabled?: boolean;
}

/**
 * Provides the hooks that enable drag and drop in a collection component,
 * such as `Table`. Pass the returned `dragAndDropHooks` to the component.
 *
 * @example
 * ```tsx
 * const { dragAndDropHooks } = useDragAndDrop({
 *   getItems: (keys) => [...keys].map((key) => ({ "text/plain": String(key) })),
 *   onReorder: (e) => moveRows(e.keys, e.target),
 * });
 * <Table dragAndDropHooks={dragAndDropHooks}>...</Table>
 * ```
 */
export function useDragAndDrop(options: DragAndDropOptions): DragAndDrop {
  const dragAndDropHooks = useMemo(() => {
    const {
      onDrop,
      onInsert,
      onItemDrop,
      onReorder,
      onRootDrop,
      getItems,
      renderDragPreview,
      renderDropIndicator,
      dropTargetDelegate,
    } = options;

    const isDraggable = !!getItems;
    const isDroppable = !!(
      onDrop ||
      onInsert ||
      onItemDrop ||
      onReorder ||
      onRootDrop
    );

    const hooks: DragAndDropHooks = {};
    if (isDraggable) {
      hooks.useDraggableCollectionState =
        function useDraggableCollectionStateOverride(
          props: DraggableCollectionStateOpts
        ) {
          return useDraggableCollectionState({
            ...props,
            ...options,
          } as DraggableCollectionStateOptions);
        };
      hooks.useDraggableCollection = useDraggableCollection;
      hooks.useDraggableItem = useDraggableItem;
      hooks.DragPreview = DragPreview;
      hooks.renderDragPreview = renderDragPreview;
    }

    // Also for collections that only receive drops, so keyboard and screen
    // reader users dragging in from elsewhere get every drop position
    if (isDraggable || isDroppable) {
      hooks.isVirtualDragging = isVirtualDragging;
    }

    if (isDroppable) {
      hooks.useDroppableCollectionState =
        function useDroppableCollectionStateOverride(
          props: DroppableCollectionStateOptions
        ) {
          return useDroppableCollectionState({ ...props, ...options });
        };
      hooks.useDroppableItem = useDroppableItem;
      hooks.useDroppableCollection = function useDroppableCollectionOverride(
        props: DroppableCollectionOptions,
        state: DroppableCollectionState,
        ref: RefObject<HTMLElement | null>
      ) {
        return useDroppableCollection({ ...props, ...options }, state, ref);
      };
      hooks.useDropIndicator = useDropIndicator;
      hooks.renderDropIndicator = renderDropIndicator;
      hooks.dropTargetDelegate = dropTargetDelegate;
      hooks.ListDropTargetDelegate = ListDropTargetDelegate;
    }

    return hooks;
  }, [options]);

  return { dragAndDropHooks };
}
