import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  AriaPopoverProps,
  DismissButton,
  Overlay,
  usePopover,
} from "@react-aria/overlays";
import {
  OverlayTriggerProps,
  OverlayTriggerState,
  useOverlayTriggerState,
} from "react-stately";
import { useIsHidden } from "@react-aria/collections";

import { mergeProps } from "@react-aria/utils";

import { RenderBaseProps, HasVariant } from "../../../types";
import { useRenderProps } from "@hooks";
import { useContextProps } from "@hooks/useContextProps";
import { useResizeObserver } from "@hooks/useResizeObserver";
import { useForwardedRef } from "@hooks/useForwardedRef";
import { PopoverUnderlay, PopoverContent } from "./Popover.styles";
import { PopoverContext } from "./Popover.context";
import { OverlayTriggerStateContext } from "../OverlayTrigger/context";
import { invertPlacementAxis } from "@utils/placement";

export interface PopoverRenderProps {
  /** Width in pixels of the triggering element that opened this popover  */
  triggerWidth: number;
}

export interface PopoverProps
  extends Omit<AriaPopoverProps, "popoverRef" | "triggerRef">,
    OverlayTriggerProps,
    RenderBaseProps<PopoverRenderProps>,
    HasVariant<"popup" | "listbox" | "menu" | "datepicker"> {
  /** A ref to the element that triggers the popover to appear. Not necessary when used with trigger wrapper */
  triggerRef?: React.RefObject<HTMLElement | null>;
  /** Id applied to the popover element */
  id?: string;
}

/**
 * An overlay positioned next to a target, such as a panel that opens from a
 * button. Put it in an `OverlayTrigger` after its trigger, or position it
 * yourself with `triggerRef` and `isOpen`. Clicking outside it or pressing
 * Escape closes it.
 *
 * For content of your own, use `variant="popup"`: a padded surface with a
 * border and shadow. Without a variant it has no visual style of its own.
 * Menus, selects and date pickers style it through their own variants.
 *
 * For a structured surface with a header, panels and actions, leave out the
 * variant and make a `<Card variant="raised">` its child.
 */
export const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  (props: PopoverProps, ref) => {
    [props, ref] = useContextProps(PopoverContext, props, ref);

    const { triggerRef, ...rest } = props;

    const contextState = useContext(OverlayTriggerStateContext);
    const localState = useOverlayTriggerState(props);
    const state = contextState ?? localState;

    const isHidden = useIsHidden();

    if (isHidden) {
      return typeof props.children === "function"
        ? props.children({ triggerWidth: 0 })
        : props.children;
    }

    if (!state.isOpen) {
      return null;
    }

    return (
      <PopoverInternal
        {...rest}
        popoverRef={ref}
        triggerRef={triggerRef!}
        state={state}
      />
    );
  }
);

interface PopoverInternalProps extends PopoverProps {
  popoverRef: React.ForwardedRef<HTMLDivElement>;
  triggerRef: React.RefObject<HTMLElement | null>;
  state: OverlayTriggerState;
}

const PopoverInternal = (props: PopoverInternalProps) => {
  const {
    children,
    offset = 8,
    placement = "bottom",
    triggerRef,
    popoverRef,
    state,
    ...rest
  } = props;

  const internalRef = useForwardedRef(popoverRef);

  const {
    popoverProps,
    underlayProps,
    placement: placementAxis,
  } = usePopover(
    {
      ...rest,
      placement,
      offset,
      triggerRef: triggerRef!,
      popoverRef: internalRef,
    },
    state
  );

  const [triggerWidth, setTriggerWidth] = useState(
    triggerRef?.current?.offsetWidth || 0
  );

  useResizeObserver(
    triggerRef?.current,
    useCallback(
      () => setTriggerWidth(triggerRef?.current?.offsetWidth || 0),
      []
    )
  );

  const renderProps = useRenderProps({
    componentClassName: "aje-popover",
    values: { triggerWidth },
    ...props,
  });

  const transformOrigin = invertPlacementAxis(placementAxis ?? "bottom");

  // A collection inside (a menu or listbox) lays its items out a frame after
  // the popover first renders, so React Aria first places the popover for an
  // empty one, then moves it, often flipping it to the other side, once it
  // measures the real size. Stay invisible until that has happened, two
  // animation frames after opening.
  const [isPositioned, setPositioned] = useState(false);
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setPositioned(true));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Overlay>
      <PopoverUnderlay {...underlayProps} className="aje-popover-underlay" />
      <PopoverContent
        ref={internalRef}
        id={rest.id}
        {...mergeProps(popoverProps, renderProps)}
        style={{
          ...popoverProps.style,
          ...renderProps.style,
          // @ts-ignore
          "--trigger-width": `${triggerWidth}px`,
        }}
        $transformOrigin={transformOrigin}
        data-positioned={isPositioned || undefined}
      >
        <DismissButton onDismiss={state.close} />
        {renderProps.children}
        <DismissButton onDismiss={state.close} />
      </PopoverContent>
    </Overlay>
  );
};
