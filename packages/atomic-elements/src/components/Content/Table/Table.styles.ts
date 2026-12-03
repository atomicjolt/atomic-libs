import { styled, css } from "styled-components";
import mixins from "@styles/mixins";
import { ComboInput, Input } from "@components/Fields";
import { SkeletonLoader } from "../../Feedback/SkeletonLoader";
import { typography, TypographyProps } from "@styles/typography";
import { flex, FlexStyleProps } from "@styles/flex";

const ShowVerticalDividerMixin = css`
  &[data-divider] {
    border-right: var(--table-border-width) solid var(--table-border-clr);
  }
`;

export const StyledTable = styled.table`
  ${mixins.Regular}
  border-spacing: 0;
  border-width: 0;
  width: 100%;
  font-size: var(--table-font-size);
  color: var(--text-clr);
  border: solid var(--table-border-clr);
  border-width: var(--table-border-width);
  border-radius: var(--table-border-radius);
  overflow: hidden;

  &[data-sticky] {
    border-left-width: 0px;

    thead th:first-child,
    tbody th:first-child,
    tfoot th:first-child {
      border-left-width: var(--table-border-width);
      position: sticky;
      left: 0rem;
      z-index: 1;
    }
  }

  &[data-has-bottom] {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

  &[data-striped="even"] {
    tbody {
      tr:nth-child(odd) {
        --table-bg-clr: var(--table-bg-clr-striped-primary);
      }

      tr:nth-child(even) {
        --table-bg-clr: var(--table-bg-clr-striped-secondary);
      }
    }
  }

  &[data-striped="odd"] {
    tbody {
      tr:nth-child(odd) {
        --table-bg-clr: var(--table-bg-clr-striped-secondary);
      }

      tr:nth-child(even) {
        --table-bg-clr: var(--table-bg-clr-striped-primary);
      }
    }
  }
`;

export const StyledRow = styled.tr`
  background-color: var(--table-bg-clr);

  &[data-dragging] {
    opacity: 0.5;
  }

  &[data-drop-target] {
    outline: 2px solid var(--accent-clr);
    outline-offset: -2px;
  }

  &[data-selected] {
    --table-bg-clr: var(--background-clr-subtle);
  }

  &[data-focus-visible] {
  }
`;

export const StyledDropIndicatorRow = styled.tr`
  height: 0;

  td {
    padding: 0;
    height: 0;
    border: none;
    position: relative;
  }

  &[data-drop-target] td::before {
    content: "";
    position: absolute;
    inset-inline: 0;
    top: -1px;
    height: 2px;
    background-color: var(--accent-clr);
    z-index: 2;
  }
`;

export const CellContent = styled.span`
  width: 100%;
`;

export const StyledTableBottom = styled.div`
  height: var(--table-cell-height);
  border: solid var(--table-border-clr);
  border-width: 0 var(--table-border-width) var(--table-border-width)
    var(--table-border-width);
  border-radius: 0 0 var(--table-border-radius) var(--table-border-radius);

  &[data-sticky] {
    position: sticky;
    left: 0;
    z-index: 1;
  }
`;

// TABLE HEADER

export const StyledThead = styled.thead`
  background-color: var(--table-bg-clr);

  tr:first-child th {
    border-top-width: 0;
  }
`;

export const ColumnContent = styled.div<FlexStyleProps>`
  width: 100%;
  position: relative;

  ${flex.defaults({ $display: "flex", $align: "center", $gap: "4px" })}
`;

export const StyledTh = styled.th`
  ${mixins.Bold}
  background-color: var(--table-bg-clr);
  border: solid var(--table-border-clr);
  border-width: var(--table-border-width) 0 0 0;
  text-align: left;
  font-size: var(--table-header-font-size);
  color: var(--text-clr-secondary);
  padding: calc(var(--table-padding-vert) + 0.25em) var(--table-padding-horz);

  ${ShowVerticalDividerMixin}

  &[data-sortable] {
    &[data-sort-visibility="selected"] {
      .swap-icon {
        visibility: hidden;
      }
    }

    &[data-sort-visibility="always"] {
      .swap-icon {
        visibility: visible;
      }
    }

    &:hover {
      background-color: var(--background-clr-hover);
      cursor: pointer;

      .swap-icon {
        visibility: visible;
      }
    }
  }

  &[data-draggable]:hover {
    background-color: var(--background-clr-hover);
    cursor: pointer;
  }

  &[data-has-children] ${ColumnContent} {
    justify-content: center;
  }
`;

export const ColumnDropIndicator = styled.div`
  background-color: var(--accent-clr);
  width: 2px;
  height: var(--table-cell-height);
  position: absolute;
  left: calc(var(--table-padding-horz) * -1 + 1px);
`;

export const SearchComboInput = styled(ComboInput)`
  --input-height: 30px;
  --input-padding-horiz: 0px;
  --btn-padding: 0px 5px;

  height: 3rem;
  width: 0;
  transition: width 0.3s ease;
  align-items: center;
  border: none;

  button {
    display: none;
  }

  &[aria-expanded="true"] {
    --input-padding-horiz: 12px;
    border: var(--input-border);
    width: 20rem;

    button {
      display: flex;
    }
  }
`;

export const SearchInput = styled(Input)``;

// TABLE BODY

export const StyledTBody = styled.tbody`
  &[data-drop-target] {
    outline: 2px solid var(--accent-clr);
    outline-offset: -2px;
  }
`;

export const RowHeader = styled.th`
  border: solid var(--table-border-clr);
  border-width: var(--table-border-width) 0 0 0;
  background-color: var(--table-bg-clr);
  text-align: left;
  font-weight: inherit;

  height: var(--table-cell-height);
  vertical-align: middle;
  padding: var(--table-padding-vert) var(--table-padding-horz);

  ${ShowVerticalDividerMixin}
`;

export const StyledCell = styled.td`
  background-color: var(--table-bg-clr);
  border: solid var(--table-border-clr);
  border-width: var(--table-border-width) 0 0 0;
  text-align: left;
  font-weight: inherit;
  font-size: var(--table-cell-font-size);
  height: var(--table-cell-height);
  vertical-align: middle;
  padding: var(--table-padding-vert) var(--table-padding-horz);

  &[data-focus-visible] {
    // Styles when a cell is focused
  }

  ${ShowVerticalDividerMixin}
`;

// TODO this height is hard-coded for the default table
// height, figure out how to make the height correct without
// changing the height of the columns
export const CellLoader = styled(SkeletonLoader)`
  width: 100%;
  height: 27px;
`;

// TABLE FOOTER

export const StyledTableFooter = styled.tfoot`
  background-color: var(--table-bg-clr);
`;
