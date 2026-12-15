import { optionIs, or, type Tester } from "@jsonforms/core";

// Some options have a second spelling as `options.format`, the way
// `format: "radio"` picks radio buttons. Both spellings work:
//
// - `multi: true` or `format: "textarea"`: a textarea
// - `autocomplete: true` or `format: "combobox"`: a filterable combobox

/** Whether a control's options ask for a textarea. */
export function isMultiLine(options: Record<string, unknown> | undefined): boolean {
  return options?.multi === true || options?.format === "textarea";
}

/** Matches a control whose options ask for a filterable combobox. */
export const isAutocomplete: Tester = or(optionIs("autocomplete", true), optionIs("format", "combobox"));
