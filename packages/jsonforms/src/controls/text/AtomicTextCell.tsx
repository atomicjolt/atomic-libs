import {
  CellProps,
  isStringControl,
  RankedTester,
  rankWith,
} from "@jsonforms/core";
import { withJsonFormsCellProps } from "@jsonforms/react";
import { TextAreaInput, TextInput } from "@atomicjolt/atomic-elements";
import { useCellProps } from "../../hooks/useControlProps";
import { fromText, toText } from "./textValue";

/** A string input with no label, description or error message. */
export function AtomicTextCell(props: CellProps) {
  const { data, path, handleChange, id } = props;
  const { options, fieldProps } = useCellProps(props);

  const Input = options.multi ? TextAreaInput : TextInput;

  return (
    <Input
      id={id}
      value={toText(data)}
      onChange={(value: string) => handleChange(path, fromText(value))}
      {...fieldProps}
    />
  );
}

export const atomicTextCellTester: RankedTester = rankWith(1, isStringControl);

export default withJsonFormsCellProps(AtomicTextCell);
