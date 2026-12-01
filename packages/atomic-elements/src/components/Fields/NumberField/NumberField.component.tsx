import { setDisplayName } from "@utils/displayName";
import { fieldWrapperDOMProps } from "@utils/fieldWrapperDOMProps";
import { useRef } from "react";
import { AriaNumberFieldProps, useNumberField } from "@react-aria/numberfield";
import { useLocale } from "@react-aria/i18n";
import { useNumberFieldState } from "react-stately";
import { useRenderProps } from "@hooks/useRenderProps";
import { ButtonContext } from "@components/Buttons/Button/Button.context";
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
import { IconButton, IconButtonProps } from "../../Buttons/IconButton";
import { ComboInputContext } from "../ComboInput";

export interface NumberFieldProps
  extends FieldProps,
    Omit<AriaProps<AriaNumberFieldProps>, "placeholder">,
    LoadingProps {}

/** Provides the accessibility implementation for a number field and its associated label, error message, and description. */
export function NumberField(props: NumberFieldProps) {
  const {
    isDisabled,
    isRequired,
    isReadOnly,
    name,
    isLoading,
    loadingLabel,
    size = "medium",
  } = props;

  const inputRef = useRef<HTMLInputElement | null>(null);

  const { locale } = useLocale();
  const state = useNumberFieldState({ ...props, locale });
  const {
    labelProps,
    inputProps,
    descriptionProps,
    errorMessageProps,
    isInvalid,
    incrementButtonProps,
    decrementButtonProps,
  } = useNumberField(
    {
      ...props,
      label: true,
    },
    state,
    inputRef
  );

  const renderProps = useRenderProps({
    ...props,
    size,
    componentClassName: "aje-input__number",
    values: { isInvalid, isDisabled, isReadOnly, isRequired },
    selectors: {
      "data-invalid": isInvalid,
      "data-disabled": isDisabled,
      "data-readonly": isReadOnly,
      "data-required": isRequired,
      "data-has-value": Boolean(String(inputRef.current?.value)),
    },
  });

  return (
    <StyledField {...renderProps} {...fieldWrapperDOMProps(props)}>
      <Provider
        values={[
          [FieldLabelContext.Provider, labelProps],
          [FieldMessageContext.Provider, descriptionProps],
          [FieldErrorContext.Provider, { ...errorMessageProps, isInvalid }],
          [
            ButtonContext.Provider,
            {
              slots: {
                increment: incrementButtonProps,
                decrement: decrementButtonProps,
              },
            },
          ],
          [ComboInputContext.Provider, { inputRef, isLoading, loadingLabel }],
          [
            FieldInputContext.Provider,
            {
              ...inputProps,
              disabled: isDisabled,
              readOnly: isReadOnly,
              name,
              ref: inputRef,
              isLoading,
              loadingLabel,
            },
          ],
        ]}
      >
        {renderProps.children}
      </Provider>
    </StyledField>
  );
}

function NumberFieldIncrementButton(props: IconButtonProps) {
  return <IconButton slot="increment" {...props} />;
}

function NumberFieldDecrementButton(props: IconButtonProps) {
  return <IconButton slot="decrement" {...props} />;
}

NumberField.IncrementButton = NumberFieldIncrementButton;
setDisplayName(NumberFieldIncrementButton, "NumberField.IncrementButton");

NumberField.DecrementButton = NumberFieldDecrementButton;
setDisplayName(NumberFieldDecrementButton, "NumberField.DecrementButton");

setDisplayName(NumberField, "NumberField");
