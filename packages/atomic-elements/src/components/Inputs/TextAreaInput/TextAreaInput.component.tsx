import React from "react";
import { composeClassName } from "@hooks/useRenderProps";
import { AriaTextFieldProps } from "@react-aria/textfield";

import { AriaProps, FieldInputProps } from "../../../types";
import {
  Label,
  Message,
  TextArea,
  TextField,
  ErrorMessage,
} from "../../Fields";

export interface TextAreaInputProps
  extends FieldInputProps,
    AriaProps<AriaTextFieldProps> {
  /**
   * The user is given the ability to resize the input
   * @default "both"
   */
  resize?: "none" | "both" | "horizontal" | "vertical";
  /** Number of visible text lines (the `rows` attribute of the textarea) */
  rows?: number;
  /** Visible width in average character widths (the `cols` attribute of the textarea) */
  cols?: number;
}

/** Textarea Component. Accepts a `ref` */
export const TextAreaInput = React.forwardRef(function TextAreaInput(
  props: TextAreaInputProps,
  ref: React.Ref<HTMLTextAreaElement>
) {
  const {
    size = "medium",
    resize = "both",
    label,
    error,
    message,
    className,
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
    rows,
    cols,
    ...rest
  } = props;
  return (
    <TextField
      className={composeClassName(className, "aje-input__textarea")}
      size={size}
      isDisabled={isDisabled}
      isInvalid={isInvalid}
      isRequired={isRequired}
      isReadOnly={isReadOnly}
      data-resize={resize === "none" ? undefined : resize}
      {...rest}
    >
      {label && <Label>{label}</Label>}
      {message && <Message>{message}</Message>}
      <TextArea ref={ref} rows={rows} cols={cols} />
      <ErrorMessage>{error}</ErrorMessage>
    </TextField>
  );
});

export default TextAreaInput;
