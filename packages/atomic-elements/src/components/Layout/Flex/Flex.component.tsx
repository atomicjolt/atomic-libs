import { forwardRef } from "react";
import { ElementWrapper, RenderBaseProps } from "../../../types";
import { LayoutProps } from "@styles/layout";
import { useContextProps } from "@hooks/useContextProps";
import { useRenderProps } from "@hooks/useRenderProps";
import { FlexStyleProps } from "@styles/flex";
import { FlexContext } from "./Flex.context";
import { FlexWrapper } from "./Flex.styles";

export interface FlexProps
  extends RenderBaseProps<never>,
    FlexStyleProps,
    LayoutProps,
    ElementWrapper<HTMLDivElement> {
  as?: "div" | "span";
}

/**
 * A `display: flex` container. `$direction`, `$align`, `$justify`, `$wrap`
 * and `$gap` lay out its children, and it takes every layout style prop.
 *
 * To size or align one child, put the flex-item props (`$flexGrow`,
 * `$flexShrink`, `$flexBasis`, `$flexAlign`, `$flexOrder`) on that child: a
 * `View`, `Flex`, `Grid` or other component with layout props.
 *
 * See [Style Props](?path=/docs/elements-foundations-style-props--overview) for the props and the values they take.
 *
 * Other HTML attributes, such as `id`, `role` and `aria-*`, are passed to the
 * element.
 */
export const Flex = forwardRef<HTMLDivElement, FlexProps>(function Flex(
  props,
  ref
) {
  [props, ref] = useContextProps(FlexContext, props, ref);

  const { className, style, children, ...rest } = props;

  const renderProps = useRenderProps({
    componentClassName: "aje-flex",
    className,
    style,
    children,
  });

  return (
    <FlexWrapper ref={ref} {...renderProps} {...rest}>
      {renderProps.children}
    </FlexWrapper>
  );
});

Flex.displayName = "Flex";
