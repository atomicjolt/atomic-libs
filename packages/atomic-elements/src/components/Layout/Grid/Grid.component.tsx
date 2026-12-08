import { forwardRef } from "react";
import { RenderBaseProps } from "../../../types";
import { useContextProps } from "@hooks/useContextProps";
import { useRenderProps } from "@hooks/useRenderProps";
import { LayoutProps } from "@styles/layout";
import { GridStyleProps } from "@styles/grid";
import { GridContext } from "./Grid.context";
import { GridWrapper } from "./Grid.styles";

export interface GridProps
  extends RenderBaseProps<never>,
    GridStyleProps,
    LayoutProps {
  as?: "div" | "span";
}

/**
 * A `display: grid` container. `$columns` and `$rows` take a number from 1
 * to 9, for that many equal tracks (`repeat(N, minmax(0, 1fr))`), or any
 * `grid-template-columns` / `grid-template-rows` value, such as `"240px 1fr"`.
 *
 * To place one child, put the grid-item props (`$gridColumn`, `$gridRow`,
 * `$gridArea`, and their `-Start` / `-End` forms) on that child.
 *
 * See [Style Props](?path=/docs/elements-foundations-style-props--overview) for the props and the values they take.
 *
 * Other HTML attributes, such as `id`, `role` and `aria-*`, are passed to the
 * element.
 */
export const Grid = forwardRef<HTMLDivElement, GridProps>(function Grid(
  props,
  ref
) {
  [props, ref] = useContextProps(GridContext, props, ref);

  const { className, style, children, ...rest } = props;

  const renderProps = useRenderProps({
    componentClassName: "aje-grid",
    className,
    style,
    children,
  });

  return (
    <GridWrapper ref={ref} {...renderProps} {...rest}>
      {renderProps.children}
    </GridWrapper>
  );
});

Grid.displayName = "Grid";
