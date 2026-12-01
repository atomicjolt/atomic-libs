import type { CellProps, ControlProps } from "@jsonforms/core";
import type { ExtendedSize } from "@atomicjolt/atomic-elements";

export interface FieldPropsOptions {
  /**
   * Whether the component takes a width `size`. CheckBox, ToggleSwitch and
   * RadioGroup don't, so they pass `false` and get no default size.
   * @default true
   */
  sized?: boolean;
}

/**
 * The default width of a sized field: `full`, so the layout decides how wide
 * it is, or `medium` with material's `options.trim: true`.
 */
export function defaultSize(options: { trim?: boolean }): ExtendedSize {
  return options.trim ? "medium" : "full";
}

/**
 * Maps JSON Forms control props onto the props shared by atomic-elements
 * fields. Sized fields default to `size: "full"` (`"medium"` with
 * `options.trim`). `uischema.options.props` is spread last so a schema can
 * pass any field prop through, including `size`.
 */
export function useControlProps(
  props: ControlProps,
  { sized = true }: FieldPropsOptions = {},
) {
  const { errors, required, enabled, uischema, config } = props;

  const options = { ...config, ...uischema.options };
  const { props: passthrough = {} } = options;
  const isInvalid = errors.length > 0;

  // `options.props.label` / `options.props.message` override the schema's
  // title / description, including for controls that render the label as
  // children (CheckBox, ToggleSwitch).
  const label = passthrough.label ?? props.label;
  const description = passthrough.message ?? props.description;

  return {
    options,
    isInvalid,
    errorMessage: errors,
    label,
    description,
    /** For components that take `label` / `message` / `error` props. */
    helpText: {
      label,
      message: description || undefined,
      error: errors || undefined,
    },
    fieldProps: {
      isRequired: !!required,
      // A read-only form (or a DISABLE rule) keeps text selectable rather than greying out.
      isReadOnly: !enabled,
      isInvalid,
      ...(sized && { size: defaultSize(options) }),
      ...passthrough,
    },
  };
}

/**
 * The cell equivalent of `useControlProps`: no label, description or error
 * text, so the input is named with `aria-label` instead.
 */
export function useCellProps(
  props: CellProps,
  { sized = true }: FieldPropsOptions = {},
) {
  const { enabled, isValid, schema, path, uischema, config } = props;

  const options = { ...config, ...uischema.options };
  const { props: passthrough = {} } = options;

  return {
    options,
    fieldProps: {
      "aria-label": schema.title ?? path,
      isReadOnly: !enabled,
      isInvalid: !isValid,
      ...(sized && { size: defaultSize(options) }),
      ...passthrough,
    },
  };
}
