import React, { DetailedHTMLProps, SelectHTMLAttributes } from "react";
import { FieldInputProps } from "../../../types";
import { useIds } from "../../../hooks/util";
import {
  SelectWrapper,
  StyledSelectField,
  StyledLoadingSelect,
  StyledSelect,
} from "./Select.styles";
import { useLoading } from "../../Feedback/Loading";
import { ErrorMessage, Label, Message } from "../../Fields";
import { fieldRenderValues, useRenderProps } from "@hooks/useRenderProps";

type LimitedSelectProps = Omit<
  DetailedHTMLProps<SelectHTMLAttributes<HTMLSelectElement>, HTMLSelectElement>,
  "className" | "style" | "id" | "size" | "onChange"
>;

export type SelectValue = string | number | readonly string[] | undefined;

export interface SelectProps<T extends SelectValue>
  extends Omit<FieldInputProps, "placeholder" | "isReadOnly">,
    LimitedSelectProps {
  /** Called with the newly selected option's value when the selection changes */
  onChange?: (value: T) => void;
}

/** Select Component. Simple wrapper around native `<select>` */
export const Select = React.forwardRef<
  HTMLSelectElement,
  SelectProps<SelectValue>
>((props, ref) => {
  const [inputId, messageId, errorId] = useIds("select", [
    "select",
    "message",
    "error",
  ]);

  const {
    children,
    onChange,
    size = "medium",
    label,
    error,
    message,
    isDisabled = false,
    isRequired = false,
    isInvalid = false,
    className: _className,
    style: _style,
    id = inputId,
    // Handled below; keep them off the native <select>.
    isLoading: _isLoading,
    loadingLabel: _loadingLabel,
    ...selectProps
  } = props;

  const { isLoading, loadingLabel } = useLoading(props);

  const renderProps = useRenderProps({
    componentClassName: "aje-input__select",
    size: props.size,
    children,
    className: props.className,
    style: props.style,
    values: fieldRenderValues(props),
    selectors: {
      "data-disabled": isDisabled,
      "data-required": isRequired,
      "data-invalid": isInvalid,
    },
  });

  return (
    <StyledSelectField {...renderProps}>
      {label && <Label htmlFor={id}>{label}</Label>}
      {message && <Message id={messageId}>{message}</Message>}

      {isLoading ? (
        <StyledLoadingSelect className={`is-${size}`} title={loadingLabel}>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            rx="var(--input-border-radius)"
            ry="var(--input-border-radius)"
          />
        </StyledLoadingSelect>
      ) : (
        <SelectWrapper>
          <StyledSelect
            id={id}
            disabled={isDisabled}
            required={isRequired}
            aria-invalid={isInvalid || undefined}
            aria-describedby={isInvalid && error ? errorId : messageId}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              onChange?.(e.target.value)
            }
            ref={ref}
            {...selectProps}
          >
            {renderProps.children}
          </StyledSelect>
        </SelectWrapper>
      )}
      {isInvalid && error && (
        <ErrorMessage id={errorId} isInvalid>
          {error}
        </ErrorMessage>
      )}
    </StyledSelectField>
  );
});

export default Select;
