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
import { MessageContext } from "./Message.context";

export const StyledMessage = styled.p`
  ${mixins.Regular}
  font-size: 1.3rem;
  padding-bottom: 5px;
  margin: 2px 0 0;
  color: var(--text-clr-secondary);
`;

export interface MessageProps
  extends ElementWrapper<HTMLParagraphElement>,
    RenderStyleProps<never> {
  children?: React.ReactNode;
  /** Size of the component */
  size?: ExtendedSize;
  /** Element or component to render as. Renders a `<p>` when unset. */
  as?: React.ElementType;
}

/** A message associated with a field. Should be used to describe the purpose of the field */
export const Message = React.forwardRef(function Message(
  props: MessageProps,
  ref: React.Ref<HTMLParagraphElement>
) {
  [props, ref] = useContextProps(MessageContext, props, ref);
  const { as, className, style, size = "auto", children, ...rest } = props;

  const renderProps = useRenderProps({
    componentClassName: undefined,
    className,
    style,
    size,
  });

  return (
    <StyledMessage as={as} ref={ref} {...renderProps} {...rest}>
      {children}
    </StyledMessage>
  );
});
