import { createContext } from "react";
import {
  DraggableCollectionState,
  DroppableCollectionState,
} from "react-stately";
import { DragAndDropHooks } from "./useDragAndDrop";

export interface DragAndDropContextValue {
  dragAndDropHooks?: DragAndDropHooks;
  dragState?: DraggableCollectionState;
  dropState?: DroppableCollectionState;
}

/** A collection's drag and drop hooks and state, for its items */
export const DragAndDropContext = createContext<DragAndDropContextValue>({});
