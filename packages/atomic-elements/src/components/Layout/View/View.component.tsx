import { forwardRef } from "react";
import { ElementWrapper, RenderBaseProps } from "../../../types";
import { useContextProps } from "@hooks/useContextProps";
import { useRenderProps } from "@hooks/useRenderProps";
import { DisplayProps, LayoutProps } from "@styles/layout";
import { BackgroundColorProps } from "@styles/colors";
import { ViewContext } from "./View.context";
import { ViewWrapper } from "./View.styles";

export interface ViewProps
  extends RenderBaseProps<never>,
    LayoutProps,
    DisplayProps,
    BackgroundColorProps,
    ElementWrapper<HTMLDivElement> {
  as?: "div" | "span";
}

/**
 * View is the fundamental layout building block: a `div` (or a `span`, with
 * `as="span"`) that takes every layout style prop, plus `$bg` and `$display`.
 * Use it for a box with its own spacing, size, position or background. To lay
 * out children in a row, column or grid, use `Flex` or `Grid`.
 *
 * See [Style Props](?path=/docs/elements-foundations-style-props--overview) for the props and the values they take.
 *
 * Other HTML attributes, such as `id`, `role` and `aria-*`, are passed to the
 * element.
 */
export const View = forwardRef<HTMLDivElement, ViewProps>(function View(
  props,
  ref
) {
  [props, ref] = useContextProps(ViewContext, props, ref);
  const { className, style, children, ...rest } = props;

  const renderProps = useRenderProps({
    componentClassName: "aje-view",
    className,
    style,
    children,
  });

  return <ViewWrapper ref={ref} {...renderProps} {...rest} />;
});

View.displayName = "View";
