import { forwardRef, type JSX } from "react";
import { SelectProps } from "react-stately";
import {
  AriaProps,
  DropdownProps,
  FieldInputProps,
  HasVariant,
  RenderChildren,
} from "../../../types";
import {
  composeClassName,
  fieldRenderValues,
  useRenderProps,
} from "@hooks/useRenderProps";
import { useTranslations } from "@hooks/useTranslations";
import { Popover } from "../../Overlays/Popover";
import { ListBox } from "../ListBox";
import { SelectField } from "@components/Fields/SelectField";
import { FloatingFieldInputWrapper } from "@components/Internal/FloatingFieldInputWrapper";
import { SelectFieldWrapper } from "@components/Fields/SelectField/SelectField.styles";
import { StyledLoadingSelect } from "./CustomSelect.styles";
import { Button } from "@components/Buttons/Button";
import { MaterialIcon } from "@components/Icons/MaterialIcon";
import { useLoading } from "@components/Feedback/Loading";

export type CustomSelectVariants = "default" | "floating" | "ghost";

export interface CustomSelectProps<T extends object>
  extends Omit<AriaProps<SelectProps<T>>, "children">,
    FieldInputProps,
    HasVariant<CustomSelectVariants>,
    DropdownProps {
  /** The options: `Item` and `Section` elements, which may be rendered
   * conditionally or by other components, or a function that renders each
   * object of `items`. */
  children?: RenderChildren<T>;
}

const buttonVariantMap: Record<string, string> = {
  default: "dropdown",
  ghost: "dropdown-ghost",
};

/** A custom version of the builtin `select` component to
 * allow for consistent styling & an extended feature set */
export const CustomSelect = forwardRef(function CustomSelect<T extends object>(
  props: CustomSelectProps<T>,
  ref: React.Ref<HTMLButtonElement>
) {
  const {
    label,
    error,
    message,
    variant = "default",
    maxHeight = 300,
    dropdownPlacement = "bottom start",
    size = "medium",
  } = props;

  const t = useTranslations();

  const placeholder = props.placeholder ?? t("select.placeholder");

  const { isLoading, loadingLabel } = useLoading(props);

  // SelectField takes className and style as given; only the variant class
  // is added here.
  const { className, variant: _variant, ...fieldProps } = props;

  // While loading there is no SelectField, so its wrapper is rendered here.
  const loadingRenderProps = useRenderProps({
    componentClassName: "aje-select",
    variant,
    size,
    className: props.className,
    style: props.style,
    values: fieldRenderValues(props),
  });

  const buttonVariant = buttonVariantMap[variant] ?? "dropdown";

  if (isLoading) {
    return (
      <SelectFieldWrapper {...loadingRenderProps}>
        <FloatingFieldInputWrapper
          floating={variant === "floating"}
          label={label}
          message={message}
          error={error}
        >
          <StyledLoadingSelect title={loadingLabel}>
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              rx="var(--input-border-radius)"
              ry="var(--input-border-radius)"
            />
          </StyledLoadingSelect>
        </FloatingFieldInputWrapper>
      </SelectFieldWrapper>
    );
  }

  return (
    <SelectField
      {...fieldProps}
      className={composeClassName(className, `aje-select--${variant}`)}
      ref={ref}
    >
      <FloatingFieldInputWrapper
        floating={variant === "floating"}
        label={label}
        message={message}
        error={error}
      >
        <Button variant={buttonVariant}>
          <SelectField.Value
            placeholder={variant === "floating" ? null : placeholder}
          />
          <MaterialIcon icon="arrow_drop_down" style={{ marginLeft: "auto" }} />
        </Button>
      </FloatingFieldInputWrapper>

      <Popover maxHeight={maxHeight} placement={dropdownPlacement}>
        <ListBox items={props.items}>{props.children}</ListBox>
      </Popover>
    </SelectField>
  );
}) as <T extends object>(
  props: CustomSelectProps<T> & React.RefAttributes<HTMLButtonElement>
) => JSX.Element;
