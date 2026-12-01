import { useCallback, useRef, useState } from "react";
import { AriaTextFieldProps, useTextField } from "@react-aria/textfield";
import { FieldProps } from "../Field";
import { AriaProps, LoadingProps } from "../../../types";
import { StyledField } from "../Field.styles";
import { Provider } from "../../Internal/Provider";
import {
  FieldErrorContext,
  FieldInputContext,
  FieldLabelContext,
  FieldMessageContext,
} from "../contexts";
import { useRenderProps } from "@hooks";
import { fieldWrapperDOMProps } from "@utils/fieldWrapperDOMProps";
import { ComboInputContext } from "../ComboInput";
import { TextAreaContext } from "../Atoms/TextArea";

export interface TextFieldProps
  extends FieldProps,
    Omit<AriaProps<AriaTextFieldProps>, "placeholder">,
    LoadingProps {}

/** Provides the accessibility implementation for a
 * text field and its associated label, error message, and description.
 * */
export function TextField(props: TextFieldProps) {
  const {
    type = "text",
    isDisabled,
    isRequired,
    isReadOnly,
    name,
    isLoading,
    loadingLabel,
    size = "medium",
  } = props;

  const [inputElementType, setInputElementType] = useState<
    "input" | "textarea" | null
  >(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  // TextField can wrap either an input or a textarea
  // This callback is used to determine which type of element is being wrapped
  // so that the correct type can be passed to useTextField
  const inputOrTextAreaRef = useCallback(
    (el: HTMLInputElement | HTMLTextAreaElement) => {
      inputRef.current = el;
      if (el) {
        setInputElementType(
          el instanceof HTMLTextAreaElement ? "textarea" : "input"
        );
      }
    },
    []
  );

  const {
    labelProps,
    inputProps,
    descriptionProps,
    errorMessageProps,
    isInvalid,
  } = useTextField(
    {
      ...props,
      // @ts-expect-error - @react-aria/textfield hasn't updated their types for React 19 yet
      onFocus: (e) => props.onFocus?.(e),
      // @ts-expect-error - @react-aria/textfield hasn't updated their types for React 19 yet
      onBlur: (e) => props.onBlur?.(e),
      inputElementType: inputElementType || "input",
      label: true,
    },
    inputRef
  );

  const renderProps = useRenderProps({
    ...props,
    size,
    componentClassName: `aje-input__${type}`,
    values: { isInvalid, isDisabled, isReadOnly, isRequired },
    selectors: {
      "data-invalid": isInvalid,
      "data-disabled": isDisabled,
      "data-readonly": isReadOnly,
      "data-required": isRequired,
      "data-has-value": !!inputRef.current?.value,
    },
  });

  const inputCtx = {
    ...inputProps,
    disabled: isDisabled,
    readOnly: isReadOnly,
    name,
    ref: inputOrTextAreaRef,
    isLoading,
    loadingLabel,
  };

  return (
    <StyledField {...renderProps} {...fieldWrapperDOMProps(props)}>
      <Provider
        values={[
          [FieldLabelContext.Provider, labelProps],
          [FieldMessageContext.Provider, descriptionProps],
          [FieldErrorContext.Provider, { ...errorMessageProps, isInvalid }],
          [ComboInputContext.Provider, { inputRef, isLoading, loadingLabel }],
          [FieldInputContext.Provider, inputCtx],
          [TextAreaContext.Provider, inputCtx],
        ]}
      >
        {renderProps.children}
      </Provider>
    </StyledField>
  );
}
