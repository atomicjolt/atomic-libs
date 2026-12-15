import {
  CellProps,
  isStringControl,
  RankedTester,
  rankWith,
} from "@jsonforms/core";
import { withJsonFormsCellProps } from "@jsonforms/react";
import { FieldInput, FieldTextArea, TextField } from "@atomicjolt/atomic-elements";
import { useCellProps } from "../../hooks/useControlProps.js";
import { fromText, toText } from "./textValue.js";
import { isMultiLine } from "../../util/uiOptions.js";

/**
 * A string input with no label, description or error message. Composed from
 * `TextField` so it renders only the input (or textarea); `useCellProps`
 * names it with `aria-label` and gives it the default width.
 */
export function AtomicTextCell(props: CellProps) {
  const { data, path, handleChange, id } = props;
  const { options, fieldProps } = useCellProps(props);

  return (
    <TextField
      id={id}
      value={toText(data)}
      onChange={(value: string) => handleChange(path, fromText(value))}
      {...fieldProps}
    >
      {isMultiLine(options) ? <FieldTextArea /> : <FieldInput />}
    </TextField>
  );
}

export const atomicTextCellTester: RankedTester = rankWith(1, isStringControl);

export default withJsonFormsCellProps(AtomicTextCell);
