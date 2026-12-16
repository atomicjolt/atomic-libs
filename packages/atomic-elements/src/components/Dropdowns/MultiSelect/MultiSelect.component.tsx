import { useContext, useRef } from "react";
import { AriaProps, DropdownProps, FieldInputProps } from "../../../types";
import { Popover } from "../../Overlays/Popover";
import { ListBox } from "../ListBox";
import { FloatingFieldInputWrapper } from "@components/Internal/FloatingFieldInputWrapper";
import { Button } from "@components/Buttons/Button";
import { MaterialIcon } from "@components/Icons/MaterialIcon";
import {
  composeClassName,
  fieldRenderValues,
  useRenderProps,
} from "@hooks/useRenderProps";
import {
  MultiSelectField,
  MultiSelectStateContext,
} from "@components/Fields/MultiSelectField";
import { MultiSelectFieldWrapper } from "@components/Fields/MultiSelectField/MultiSelectField.styles";
import { ButtonText, StyledLoadingMultiSelect } from "./MultiSelect.styles";
import { AriaMultiSelectProps } from "../../Fields/MultiSelectField";
import { useLoading } from "@components/Feedback/Loading";

export interface MultiSelectProps<T extends object>
  extends AriaProps<AriaMultiSelectProps<T>>,
    FieldInputProps,
    DropdownProps {
  /** Visual style of the field.
   * @default "default"
   */
  variant?: "default" | "floating";
  /** Text shown in the trigger once one or more items are selected.
   * @default "Items selected"
   */
  selectionPlaceholder?: string;
}

const buttonVariantMap: Record<string, string> = {
  default: "dropdown",
  floating: "dropdown",
};

/** MultiSelect is a dropdown that allows the user to select multiple options from a list */
export function MultiSelect<T extends object>(props: MultiSelectProps<T>) {
  const ref = useRef(null);

  const {
    label,
    error,
    message,
    placeholder = "Select an option",
    selectionPlaceholder = "Items selected",
    variant = "default",
    maxHeight = 300,
    dropdownPlacement = "bottom start",
    size = "medium",
  } = props;

  const { isLoading, loadingLabel } = useLoading(props);

  // MultiSelectField takes className and style as given; only the variant
  // class is added here.
  const { className, variant: _variant, ...fieldProps } = props;

  // While loading there is no MultiSelectField, so its wrapper is rendered
  // here.
  const loadingRenderProps = useRenderProps({
    componentClassName: "aje-multiselect",
    variant,
    size,
    className: props.className,
    style: props.style,
    values: fieldRenderValues(props),
  });

  const buttonVariant = buttonVariantMap[variant] ?? "dropdown";

  if (isLoading) {
    return (
      <MultiSelectFieldWrapper {...loadingRenderProps}>
        <FloatingFieldInputWrapper
          label={label}
          message={message}
          error={error}
          floating={variant === "floating"}
        >
          <StyledLoadingMultiSelect title={loadingLabel}>
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              rx="var(--input-border-radius)"
              ry="var(--input-border-radius)"
            />
          </StyledLoadingMultiSelect>
        </FloatingFieldInputWrapper>
      </MultiSelectFieldWrapper>
    );
  }

  return (
    <MultiSelectField
      {...fieldProps}
      className={composeClassName(className, `aje-multiselect--${variant}`)}
      ref={ref}
    >
      <FloatingFieldInputWrapper
        label={label}
        message={message}
        error={error}
        floating={variant === "floating"}
      >
        <Button variant={buttonVariant}>
          <MultiSelectText
            selectionPlaceholder={selectionPlaceholder}
            placeholder={placeholder}
            variant={variant}
          />
          <MaterialIcon icon="arrow_drop_down" style={{ marginLeft: "auto" }} />
        </Button>
      </FloatingFieldInputWrapper>
      <Popover maxHeight={maxHeight} placement={dropdownPlacement}>
        <ListBox items={props.items}>{props.children!}</ListBox>
      </Popover>
    </MultiSelectField>
  );
}

interface MultiSelectTextProps {
  selectionPlaceholder: string;
  placeholder: string;
  variant: string;
}

function MultiSelectText(props: MultiSelectTextProps) {
  const { selectionPlaceholder, placeholder, variant } = props;

  const state = useContext(MultiSelectStateContext);

  if (!state) return;

  if (variant === "floating") {
    if (state.selectionManager.selectedKeys.size > 0) {
      return <ButtonText>{selectionPlaceholder}</ButtonText>;
    }

    return "";
  }

  if (state.selectionManager.selectedKeys.size > 0) {
    return <ButtonText>{selectionPlaceholder}</ButtonText>;
  }

  return <ButtonText>{placeholder}</ButtonText>;
}
