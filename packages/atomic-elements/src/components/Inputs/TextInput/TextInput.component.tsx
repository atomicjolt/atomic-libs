import React from "react";
import { AriaTextFieldProps } from "@react-aria/textfield";
import { composeClassName } from "@hooks/useRenderProps";
import { AriaProps, FieldInputProps, HasVariant } from "../../../types";
import { Input, TextField } from "../../Fields";
import { FloatingFieldInputWrapper } from "../../Internal/FloatingFieldInputWrapper";

type Variants = "default" | "floating";

export interface TextInputProps
  extends AriaProps<AriaTextFieldProps>,
    FieldInputProps,
    HasVariant<Variants> {}

/**
 * A single-line text input with a label, help text and error message.
 * Forwards a `ref` to the input element. Use `TextAreaInput` for multi-line
 * text and `NumberInput` for numbers.
 */
export const TextInput = React.forwardRef(function TextInput(
  props: TextInputProps,
  ref: React.Ref<HTMLInputElement>
) {
  const {
    type = "text",
    size = "medium",
    variant = "default",
    className,
    label,
    message,
    error,
    ...rest
  } = props;
  return (
    <TextField
      type={type}
      size={size}
      className={composeClassName(className, `aje-input--${variant}`)}
      {...rest}
    >
      <FloatingFieldInputWrapper
        floating={variant === "floating"}
        label={label}
        message={message}
        error={error}
      >
        <Input ref={ref} />
      </FloatingFieldInputWrapper>
    </TextField>
  );
});

export default TextInput;
