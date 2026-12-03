import { AriaTableProps } from "@react-aria/table";
import {
  TableState as StatelyTableState,
  TreeGridState as StatelyTreeGridState,
} from "@react-stately/table";
import { Expandable, SelectionMode } from "@react-types/shared";
import {
  SelectionBehavior,
  Sortable,
  MultipleSelection,
} from "@react-types/shared";

import {
  Key,
  MaterialIcons,
  RenderBaseProps,
  SearchDescriptor,
  SuggestStrings,
} from "../../../types";
import { TableCollection } from "./TableCollection";
import type { DragAndDropHooks } from "../../DragAndDrop/useDragAndDrop";

export interface LoadingProps {
  /** Whether the table is in a loading state
   * @selector [data-loading]
   */
  isLoading?: boolean;
  /** Label announced to screen readers while loading
   * @default "Loading" (translated)
   */
  loadingLabel?: string;
  /** The number of rows to render when loading
   * @default 10
   */
  loadingRows?: number;
}

export interface SearchProps {
  /** Object representing the current search state of the table */
  searchDescriptor?: SearchDescriptor;
  /** Handler called whenever a change is made to the searchDescriptor */
  onSearchChange?: (descriptor: SearchDescriptor) => void;
}

export interface SearchState {
  column: Key | null;
  text: string;
  clear: () => void;
  set: (column: Key | null, text: string) => void;
}

export interface ColumnReorderProps {
  /** Handler called whenever a column is reordered */
  onColumnReorder?: (newOrder: Key[]) => void;
}

export type TableVariants = SuggestStrings<"default" | "grid" | "full-borders">;

export interface RenderEmptyProps {
  /** The content to render when the table has no rows
   * The content provided is rendered within a Table row that
   * spans all the columns in the table.
   */
  renderEmpty?: React.ReactNode | (() => React.ReactNode);
}

export interface TableProps<T>
  extends Omit<AriaTableProps, "id">,
    MultipleSelection,
    Sortable,
    SearchProps,
    RenderBaseProps<never>,
    Expandable {
  /** Not implemented yet: setting it to `true` throws. Kept for a future
   * row-nesting feature.
   */
  allowsExpandableRows?: boolean;

  /** The selection behavior for the table. */
  selectionBehavior?: SelectionBehavior;

  children?: React.ReactNode;

  /** Keeps the first column (the row header) fixed in place while the
   * table scrolls horizontally.
   * @selector [data-sticky]
   */
  isSticky?: boolean;

  id?: string;

  /** Table makes use of <Table.Bottom> to attach
   * additional content to the bottom of the table
   * @default false
   */
  hasBottom?: boolean;

  /** Whether the table rows have alternating background colors
   * @selector [data-striped]
   */
  striped?: "even" | "odd";

  /** Icon set used for sorting and searching. Icons you pass are merged
   * over the defaults.
   * @default { sortAscending: "arrow_drop_down", sortDescending: "arrow_drop_up", sortNeutral: "swap_vert", searchOpen: "search", searchClose: "close" }
   */
  icons?: Partial<TableColumnIcons>;

  /** Determines the visibility of the column's sort controls
   * - "always" shows sort controls regardless of sorting state
   * - "selected" shows sort controls only when the column is currently sorted
   * @default "selected"
   */
  sortVisibility?: "always" | "selected";

  /** The hooks returned by `useDragAndDrop`, to let users drag rows, such as
   * to reorder them. Each draggable row needs a
   * `<IconButton slot="drag" icon="drag_indicator" />` in one of its cells,
   * so keyboard and screen reader users can drag it too.
   */
  dragAndDropHooks?: DragAndDropHooks;
}

export interface TableStateExtensions {
  search: SearchState;
  reorderColumns: (droppedKey: Key, nextKey: Key) => void;
}

export interface TableState<T>
  extends StatelyTableState<T>,
    TableStateExtensions {
  collection: TableCollection<T>;
}

export interface TreeGridState<T>
  extends StatelyTreeGridState<T>,
    TableStateExtensions {
  collection: TableCollection<T>;
}

export interface TableInternalProps<T extends object> extends TableProps<T> {
  collection: TableCollection<T>;
}

export interface TableColumnIcons {
  sortAscending: MaterialIcons;
  sortDescending: MaterialIcons;
  sortNeutral: MaterialIcons;
  searchOpen: MaterialIcons;
  searchClose: MaterialIcons;
}

export interface TableOptions {
  /** Not implemented yet: setting it to `true` throws. Kept for a future
   * row-nesting feature.
   */
  allowsExpandableRows?: boolean;

  /** The selection behavior for the table. */
  selectionBehavior?: SelectionBehavior;

  /** Whether rows can be selected, and how many at once. */
  selectionMode?: SelectionMode;

  /** Whether the table is in a sticky state */
  isSticky?: boolean;

  /** Whether to show a bottom to the table */
  hasBottom?: boolean;

  /** Icon set used for sorting and searching */
  icons: TableColumnIcons;

  /** Determines the visibility of the column's sort controls
   * - "always" shows sort controls regardless of sorting state
   * - "selected" shows sort controls only when the column is currently sorted
   */
  sortVisibility: "always" | "selected";
}
