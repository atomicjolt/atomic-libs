import React from "react";
import { styled } from "styled-components";
import mixins from "../../../../styles/mixins";
import {
  ElementWrapper,
  ExtendedSize,
  RenderStyleProps,
} from "../../../../types";
import { useContextProps } from "@hooks/useContextProps";
import { LabelContext } from "./Label.context";
import { useRenderProps } from "@hooks";

const StyledLabel = styled.label<{ $paddingBottom: string }>`
  ${mixins.Bold}
  display: block;
  font-size: 1.3rem;
  line-height: 1.1;
  color: var(--text-clr);

  ${({ $paddingBottom = "5px" }) =>
    $paddingBottom && `padding-bottom: ${$paddingBottom};`}
`;

export interface LabelProps
  extends ElementWrapper<
      HTMLLabelElement,
      React.LabelHTMLAttributes<HTMLLabelElement>
    >,
    RenderStyleProps<never> {
  children?: React.ReactNode;
  /** Size of the component */
  size?: ExtendedSize;
  /** Element or component to render as.
   * @default "label"
   */
  as?: React.ElementType;
  /** @default "5px" */
  $paddingBottom?: string;
}

/** A label for a field */
export const Label = React.forwardRef(function Label(
  props: LabelProps,
  ref: React.Ref<HTMLLabelElement>
) {
  [props, ref] = useContextProps(LabelContext, props, ref);

  const {
    className,
    style,
    size,
    as = "label",
    $paddingBottom,
    children,
    ...rest
  } = props;

  const renderProps = useRenderProps({
    componentClassName: undefined,
    className,
    style,
    size,
  });

  return (
    <StyledLabel
      as={as}
      ref={ref}
      $paddingBottom={$paddingBottom}
      {...renderProps}
      {...rest}
    >
      {children}
    </StyledLabel>
  );
});
