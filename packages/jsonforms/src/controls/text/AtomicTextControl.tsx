import {
  ControlProps,
  isStringControl,
  RankedTester,
  rankWith,
} from "@jsonforms/core";
import { withJsonFormsControlProps } from "@jsonforms/react";
import { TextAreaInput, TextInput } from "@atomicjolt/atomic-elements";
import { useControlProps } from "../../hooks/useControlProps.js";
import { fromText, toText } from "./textValue.js";
import { isMultiLine } from "../../util/uiOptions.js";

/** A string field. `options.multi` (or `format: "textarea"`) renders a textarea. */
export function AtomicTextControl(props: ControlProps) {
  const { data, path, handleChange, visible, id } = props;
  const { options, helpText, fieldProps } = useControlProps(props);

  if (!visible) return null;

  const Input = isMultiLine(options) ? TextAreaInput : TextInput;

  return (
    <Input
      id={id}
      value={toText(data)}
      onChange={(value: string) => handleChange(path, fromText(value))}
      {...helpText}
      {...fieldProps}
    />
  );
}

export const atomicTextControlTester: RankedTester = rankWith(1, isStringControl);

export default withJsonFormsControlProps(AtomicTextControl);
