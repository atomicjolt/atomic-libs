import React from "react";
import { styled } from "styled-components";
import mixins from "../../../../styles/mixins";
import {
  ElementWrapper,
  ExtendedSize,
  RenderStyleProps,
} from "../../../../types";
import { useContextProps } from "@hooks/useContextProps";
import { useRenderProps } from "@hooks";
import { ErrorMessageContext } from "./ErrorMessage.context";

/** A styled error message */
export const StyledErrorMessage = styled.p`
  ${mixins.Bold}
  font-size: 1.3rem;
  margin: 3px 0 0;
  color: var(--error-clr);
`;

export interface ErrorMessageProps
  extends ElementWrapper<HTMLParagraphElement>,
    RenderStyleProps<never> {
  children?: React.ReactNode;
  /** Size of the component */
  size?: ExtendedSize;
  /** Element or component to render as.
   * @default "p"
   */
  as?: React.ElementType;
  /** Whether the error is shown. Nothing renders unless this is true.
   * Set automatically when used inside a Field. */
  isInvalid?: boolean;
}

/** An error message for a field */
export const ErrorMessage = React.forwardRef(function ErrorMessage(
  props: ErrorMessageProps,
  ref: React.Ref<HTMLParagraphElement>
) {
  [props, ref] = useContextProps(ErrorMessageContext, props, ref);
  const {
    className,
    style,
    size = "medium",
    as = "p",
    isInvalid,
    children,
    ...rest
  } = props;

  const renderProps = useRenderProps({
    componentClassName: undefined,
    className,
    style,
    size,
  });

  if (!isInvalid) return;

  return (
    <StyledErrorMessage as={as} ref={ref} {...renderProps} {...rest}>
      {children}
    </StyledErrorMessage>
  );
});
