import { RefObject, useContext, useRef } from "react";
import {
  Overlay,
  useOverlayPosition,
  AriaPositionProps,
  PositionProps,
} from "@react-aria/overlays";
import { useTooltip } from "@react-aria/tooltip";
import { OverlayTriggerProps } from "react-stately";
import { ToolTipArrow, ToolTipOverlay } from "./ToolTip.styles";
import { RenderBaseProps } from "../../../types";
import { TooltipContext, TooltipStateContext } from "./ToolTip.context";
import { useContextProps } from "../../../hooks/useContextProps";
import {
  mergeProps,
  useEnterAnimation,
  useExitAnimation,
} from "@react-aria/utils";
import { useRenderProps } from "@hooks";

export interface ToolTipProps
  extends PositionProps,
    Pick<AriaPositionProps, "arrowBoundaryOffset">,
    OverlayTriggerProps,
    RenderBaseProps<never> {
  /**
   * The ref for the element which the tooltip positions itself with respect to.
   *
   * When used within a TooltipTrigger this is set automatically. It is only required when used standalone.
   */
  triggerRef?: React.RefObject<Element | null>;

  /** Placement of the tooltip relative to the target element
   * @default "top"
   */
  placement?: "right" | "left" | "top" | "bottom";

  /** Time in milliseconds for the tooltip to fade in and out. The tooltip
   * stays mounted until the fade-out finishes.
   * @default 300
   */
  transitionDuration?: number;
}

/**
 * A popup with more information about an element, shown when the element is
 * hovered or focused.
 *
 * Put it in a `ToolTipTrigger` after its target: the trigger connects the two
 * and opens the tooltip. Focusable atomic-elements components (`Button`,
 * `TextInput`, …) work as targets as they are; wrap anything else in
 * `ToolTipTarget`.
 *
 * @example
 * <ToolTipTrigger>
 *   <Button>Save</Button>
 *   <ToolTip>Saves your changes</ToolTip>
 * </ToolTipTrigger>
 */
export function ToolTip(props: ToolTipProps) {
  let ref = useRef<HTMLDivElement>(null);
  [props, ref] = useContextProps(TooltipContext, props, ref);
  const { triggerRef, transitionDuration = 300, ...rest } = props;

  const state = useContext(TooltipStateContext);

  // Stays true while the fade-out runs, so the tooltip unmounts only once the
  // CSS transition has finished.
  const isExiting = useExitAnimation(ref, state.isOpen);

  const { tooltipProps } = useTooltip({ ...rest }, state);

  const { overlayProps, arrowProps, placement } = useOverlayPosition({
    targetRef: triggerRef!,
    overlayRef: ref,
    isOpen: state.isOpen || isExiting,
    placement: props.placement || "top",
    offset: props.offset ?? 2,
    crossOffset: props.crossOffset,
    arrowBoundaryOffset: props.arrowBoundaryOffset,
    shouldFlip: props.shouldFlip,
  });

  const renderProps = useRenderProps({
    componentClassName: "aje-tooltip",
    ...props,
  });

  if (!state.isOpen && !isExiting) return null;

  const mergedProps = mergeProps(overlayProps, tooltipProps, renderProps);

  return (
    <Overlay>
      <ToolTipContent
        overlayRef={ref}
        isExiting={isExiting}
        transitionDuration={transitionDuration}
        placement={placement ?? undefined}
        {...mergedProps}
        style={{
          ...mergedProps.style,
          // Override Z-index to be one higher than popovers
          // so tooltips can be used inside of popovers without issue
          zIndex: 100_001,
        }}
      >
        {renderProps.children}
        <ToolTipArrow {...arrowProps} />
      </ToolTipContent>
    </Overlay>
  );
}

interface ToolTipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  overlayRef: RefObject<HTMLDivElement | null>;
  isExiting: boolean;
  transitionDuration: number;
  placement?: string;
}

/** The tooltip element. Separate from ToolTip so the enter animation starts
 * when it mounts. */
function ToolTipContent({
  overlayRef,
  isExiting,
  transitionDuration,
  placement,
  ...props
}: ToolTipContentProps) {
  // True on the first render: the element mounts with its "hidden" styles,
  // then [data-entering] is removed and the CSS transition runs.
  const isEntering = useEnterAnimation(overlayRef);

  return (
    <ToolTipOverlay
      ref={overlayRef}
      $transitionDuration={transitionDuration}
      data-entering={isEntering || undefined}
      data-exiting={isExiting || undefined}
      data-placement={placement ?? undefined}
      {...props}
    />
  );
}
