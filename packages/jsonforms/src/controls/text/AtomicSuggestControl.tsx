import {
  and,
  ControlProps,
  isDateControl,
  isDateTimeControl,
  isStringControl,
  isTimeControl,
  not,
  or,
  RankedTester,
  rankWith,
  schemaMatches,
  Tester,
} from "@jsonforms/core";
import { withJsonFormsControlProps } from "@jsonforms/react";
import { ComboBox, Item } from "@atomicjolt/atomic-elements";
import { useControlProps } from "../../hooks/useControlProps.js";
import { isMultiLine } from "../../util/uiOptions.js";
import { fromText, toText } from "./textValue.js";

/**
 * A `string` field with `options.suggest: string[]`: a ComboBox that offers
 * the suggestions but stores whatever is typed, like a text input.
 */
export function AtomicSuggestControl(props: ControlProps) {
  const { data, path, handleChange, visible, id } = props;
  const { options, helpText, fieldProps } = useControlProps(props);
  if (!visible) return null;

  const suggest: string[] = options.suggest;

  return (
    <ComboBox
      id={id}
      allowsCustomValue
      inputValue={toText(data)}
      // Picking a suggestion also sets the input text, so this covers both.
      onInputChange={(value: string) => handleChange(path, fromText(value))}
      {...helpText}
      {...fieldProps}
    >
      {suggest.map((suggestion, index) => (
        <Item key={index} id={String(index)} textValue={suggestion}>
          {suggestion}
        </Item>
      ))}
    </ComboBox>
  );
}

// `options.multi` (or `format: "textarea"`) asks for a textarea, which wins
// over suggestions.
const hasSuggest: Tester = (uischema) =>
  Array.isArray(uischema.options?.suggest) && !isMultiLine(uischema.options);

// A plain string: enum / oneOf fields use the select controls, and date-like
// formats the date controls, even with `options.suggest`.
const isFreeText = and(
  isStringControl,
  schemaMatches((schema) => schema.enum === undefined && schema.oneOf === undefined),
  not(or(isDateControl, isTimeControl, isDateTimeControl)),
);

export const atomicSuggestControlTester: RankedTester = rankWith(2, and(isFreeText, hasSuggest));

export default withJsonFormsControlProps(AtomicSuggestControl);
