import React from "react";
import {
  IconComponentBase,
  MaterialIcons,
  MaterialIconVariants,
} from "../../../types";
import { useRenderProps } from "../../../hooks";
import { StyledIcon } from "../Icons.styles";
import { filterDOMProps, mergeProps, useObjectRef } from "@react-aria/utils";
import { useFocusable } from "@react-aria/focus";

export interface MaterialIconProps extends IconComponentBase<never> {
  /** Name of the Material icon */
  icon: MaterialIcons;
  /** The type of material icon to
   * render. Note that the font for that
   * style needs to be in scope for it to render properly
   * @default "default"
   */
  variant?: MaterialIconVariants;

  /** @deprecated - use isDisabled
   * @default false
   */
  disabled?: boolean;
}

/** Small Utility component for rendering out
 * material-icons with some sensible defaults.
 *
 * The icon is hidden from screen readers (`aria-hidden`), so its name is never
 * read out. When an icon is the only content of a control, give the control
 * its own label, such as `aria-label` on an `IconButton`. */
export const MaterialIcon = React.forwardRef<HTMLElement, MaterialIconProps>(
  function MaterialIcon(props, forwardedRef) {
    const {
      icon,
      className,
      variant = "default",
      size = "medium",
      disabled = false,
      isDisabled = disabled,
      isFocusable = false,
      style,
      ...rest
    } = props;

    const ref = useObjectRef(forwardedRef);

    const materialIconClass =
      variant === "default" ? "material-icons" : `material-icons-${variant}`;

    const renderProps = useRenderProps({
      componentClassName: "aje-icon",
      className: [materialIconClass, className],
      size,
      style,
      selectors: {
        "data-disabled": isDisabled,
      },
    });

    const componentProps = [filterDOMProps(rest), renderProps];

    const { focusableProps } = useFocusable({}, ref);

    if (isFocusable) {
      componentProps.push(focusableProps);
    }

    const mergedProps = mergeProps(...componentProps);

    return (
      <StyledIcon ref={ref} aria-hidden {...mergedProps}>
        {icon}
      </StyledIcon>
    );
  }
);

export default MaterialIcon;
