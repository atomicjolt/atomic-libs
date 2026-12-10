import React from "react";
import cn from "classnames";
import { resolveFieldStyleProps } from "@hooks/useRenderProps";
import { AriaTextFieldProps } from "@react-aria/textfield";

import { AriaProps, FieldInputProps } from "../../../types";
import { TextAreaWrapper } from "./TextAreaInput.styles";
import { Label, Message, TextArea, ErrorMessage } from "../../Fields";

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
    className: _className,
    style: _style,
    isDisabled,
    isInvalid,
    isRequired,
    isReadOnly,
    rows,
    cols,
    ...rest
  } = props;
  const { className, style } = resolveFieldStyleProps(props);

  return (
    <TextAreaWrapper
      className={cn("aje-input__textarea", className)}
      style={style}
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
    </TextAreaWrapper>
  );
});

export default TextAreaInput;
