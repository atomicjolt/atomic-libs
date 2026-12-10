import React from "react";
import { AriaTextFieldProps } from "@react-aria/textfield";
import classNames from "classnames";
import { resolveFieldStyleProps } from "@hooks/useRenderProps";
import { AriaProps, FieldInputProps, HasVariant } from "../../../types";
import { StyledTextField } from "../Inputs.styles";
import { Input } from "../../Fields";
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
    className: _className,
    style: _style,
    label,
    message,
    error,
    ...rest
  } = props;
  const { className, style } = resolveFieldStyleProps(props);

  return (
    <StyledTextField
      type={type}
      size={size}
      className={classNames(className, {
        [`aje-input--${variant}`]: variant,
      })}
      style={style}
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
    </StyledTextField>
  );
});

export default TextInput;
