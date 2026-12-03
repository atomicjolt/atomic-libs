import React, { useContext } from "react";
import { Node } from "@react-types/shared";
import { useRenderProps } from "@hooks/useRenderProps";
import { Collection, createBranchComponent } from "@react-aria/collections";
import { TableRowGroup } from "./TableRowGroup";
import { LoadingProps } from "../Table.types";
import { StyledTBody } from "../Table.styles";
import { LoadingTableRows } from "./Loading";
import { EmptyTable } from "./EmptyTable";
import { TableStateContext } from "../Table.context";
import { useCollectionRenderer } from "@hooks/useCollectionRenderer";
import { useLoading } from "@components/Feedback/Loading";
import { useTranslations } from "@hooks/useTranslations";
import { DragAndDropContext } from "../../../DragAndDrop/useDragAndDrop";
import {
  TableRootDropIndicator,
  useRenderDropIndicator,
} from "./TableDropIndicator";

export interface TableBodyProps<T> extends LoadingProps {
  renderEmpty?: (() => React.ReactNode) | React.ReactNode;
  /** The contents of the table body. Supports static items or a function for dynamic rendering. */
  children?: React.ReactNode | ((item: T) => React.ReactNode);
  /** A list of row objects in the table body used when dynamically rendering rows. */
  items?: Iterable<T>;
}

export const TableBody = createBranchComponent(
  "tablebody",
  function TableBody<T extends object>(
    props: TableBodyProps<T>,
    ref: React.ForwardedRef<HTMLTableSectionElement>,
    body: Node<T>
  ) {
    const state = useContext(TableStateContext)!;
    const { loadingRows = 10 } = props;
    const { isLoading, loadingLabel } = useLoading(props);
    const t = useTranslations();
    const { dropState } = useContext(DragAndDropContext);
    const isRootDropTarget = !!dropState?.isDropTarget({ type: "root" });

    const renderProps = useRenderProps({
      componentClassName: "aje-table__body",
      selectors: {
        "data-empty": !body.hasChildNodes,
        "data-loading": isLoading,
        "data-drop-target": isRootDropTarget,
      },
    });

    const { CollectionBranchRenderer } = useCollectionRenderer();
    const renderDropIndicator = useRenderDropIndicator();

    return (
      <TableRowGroup
        type={StyledTBody}
        ref={ref}
        aria-busy={isLoading || undefined}
        {...renderProps}
      >
        {renderDropIndicator && !isLoading && <TableRootDropIndicator />}

        {!body.hasChildNodes && !isLoading && (
          <EmptyTable state={state} renderEmpty={props.renderEmpty} />
        )}

        {isLoading && (
          <LoadingTableRows
            state={state}
            rows={loadingRows}
            label={loadingLabel ?? t("loading")}
          />
        )}

        {!isLoading && !renderDropIndicator && (
          <CollectionBranchRenderer
            collection={state.collection}
            parent={body}
          />
        )}

        {!isLoading &&
          renderDropIndicator &&
          rowsWithDropIndicators(
            [...state.collection.getChildren!(body.key)],
            renderDropIndicator
          )}
      </TableRowGroup>
    );
  },
  (props) => <Collection items={props.items}>{props.children}</Collection>
);

// Each row with the drop indicator before it, and one after the last row
function rowsWithDropIndicators<T>(
  rows: Node<T>[],
  renderDropIndicator: NonNullable<ReturnType<typeof useRenderDropIndicator>>
) {
  const items = rows.filter((row) => row.type === "item");
  const last = items[items.length - 1];

  return (
    <>
      {rows.map((row) => (
        <React.Fragment key={row.key}>
          {row.type === "item" &&
            renderDropIndicator({
              type: "item",
              key: row.key,
              dropPosition: "before",
            })}
          {row.render!(row)}
        </React.Fragment>
      ))}
      {last &&
        renderDropIndicator({
          type: "item",
          key: last.key,
          dropPosition: "after",
        })}
    </>
  );
}

// @ts-expect-error Setting displayName on a generic component causes a TypeScript error
TableBody.displayName = "Table.Body";
