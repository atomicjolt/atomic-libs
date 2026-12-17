import React, { forwardRef, type JSX } from "react";
import { AriaComboBoxProps } from "@react-aria/combobox";
import {
  AriaProps,
  CanHaveIcon,
  DropdownProps,
  FieldInputProps,
  HasVariant,
  MaterialIcons,
  RenderChildren,
} from "../../../types";
import { IconButton } from "../../Buttons/IconButton";
import { Popover } from "../../Overlays/Popover";
import { ListBox } from "../ListBox";
import { ComboInput, Input } from "../../Fields";
import { ComboBoxField } from "@components/Fields/ComboBoxField";
import { MaterialIcon } from "@components/Icons/MaterialIcon";
import { FloatingFieldInputWrapper } from "@components/Internal/FloatingFieldInputWrapper";
import { StyledLoadingComboBox } from "./Combobox.styles";
import { composeClassName } from "@hooks/useRenderProps";
import { useLoading } from "@components/Feedback/Loading";

export interface ComboBoxProps<T>
  extends Omit<AriaProps<AriaComboBoxProps<T>>, "children">,
    FieldInputProps,
    CanHaveIcon,
    HasVariant<"default" | "floating">,
    DropdownProps {
  /** Optional icon to render before the input */
  prefixIcon?: MaterialIcons;
  /** The options: `Item` and `Section` elements, which may be rendered
   * conditionally or by other components, or a function that renders each
   * object of `items`. */
  children?: RenderChildren<T>;
}

/** ComboBox combines a text input field with a dropdown list of options for the user to select from */
export const ComboBox = forwardRef(function ComboBox<T extends object>(
  props: ComboBoxProps<T>,
  ref: React.Ref<HTMLInputElement>
) {
  const {
    icon = "search",
    prefixIcon,
    iconVariant,
    label,
    message,
    error,
    variant = "default",
    maxHeight = 300,
    dropdownPlacement = "bottom start",
    size = "medium",
  } = props;

  const { isLoading, loadingLabel } = useLoading(props);

  // ComboBoxField takes className and style as given; only the variant class
  // is added here.
  const { className, variant: _variant, ...fieldProps } = props;
  const fieldClassName = composeClassName(
    className,
    `aje-combobox--${variant}`
  );

  if (isLoading) {
    return (
      <ComboBoxField {...fieldProps} className={fieldClassName} ref={ref}>
        <FloatingFieldInputWrapper
          label={label}
          message={message}
          error={error}
          floating={variant === "floating"}
        >
          <StyledLoadingComboBox title={loadingLabel}>
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              rx="var(--input-border-radius)"
              ry="var(--input-border-radius)"
            />
          </StyledLoadingComboBox>
        </FloatingFieldInputWrapper>
      </ComboBoxField>
    );
  }

  return (
    <ComboBoxField {...fieldProps} className={fieldClassName} ref={ref}>
      <FloatingFieldInputWrapper
        label={label}
        message={message}
        error={error}
        floating={variant === "floating"}
      >
        <ComboInput padding="both">
          {prefixIcon && (
            <MaterialIcon icon={prefixIcon} variant={iconVariant} />
          )}
          <Input size="full" />
          <IconButton
            icon={icon}
            variant="content"
            iconVariant={iconVariant}
            size="auto"
          />
        </ComboInput>
      </FloatingFieldInputWrapper>

      <Popover maxHeight={maxHeight} placement={dropdownPlacement}>
        <ListBox items={props.items}>{props.children}</ListBox>
      </Popover>
    </ComboBoxField>
  );
}) as <T extends object>(
  props: ComboBoxProps<T> & { ref?: React.Ref<HTMLInputElement> }
) => JSX.Element;
