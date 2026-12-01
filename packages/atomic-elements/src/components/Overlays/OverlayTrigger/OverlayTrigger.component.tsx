import { useContext, useRef } from "react";
import { useOverlayTrigger } from "@react-aria/overlays";
import { PressResponder } from "@react-aria/interactions";
import {
  OverlayTriggerProps as RSOverlayTriggerProps,
  useOverlayTriggerState,
} from "react-stately";

import { PopoverContext } from "../Popover/Popover.context";
import { Provider } from "../../Internal/Provider";
import { HasChildren } from "../../../types";
import { OverlayTriggerStateContext } from "./context";
import { ModalContext } from "../Modal/Modal.context";

export interface OverlayTriggerProps
  extends RSOverlayTriggerProps,
    HasChildren {
  /** The type of overlay you want to create
   * @default "dialog"
   */
  type?: "dialog" | "menu" | "listbox" | "tree" | "grid";
}

/**
 * Connects a trigger to the overlay it opens. Its children are the trigger
 * (any pressable component, like `Button`, or an element wrapped in
 * `Pressable`), then the overlay (a `Popover` or `Modal`). Pressing the trigger
 * opens the overlay.
 *
 * It keeps the open state itself, or pass `isOpen` / `onOpenChange` to control
 * it.
 */
export function OverlayTrigger(props: OverlayTriggerProps) {
  const state = useOverlayTriggerState(props);
  const parentModalContext = useContext(ModalContext);
  const ref = useRef<HTMLElement>(null);
  const { type = "dialog" } = props;
  const { overlayProps, triggerProps } = useOverlayTrigger(
    { type },
    state,
    ref
  );

  return (
    <Provider
      values={[
        [OverlayTriggerStateContext.Provider, state],
        [
          PopoverContext.Provider,
          { triggerRef: ref, isOpen: state.isOpen, ...overlayProps },
        ],
        [
          ModalContext.Provider,
          {
            triggerRef: ref,
            ...parentModalContext,
            ...overlayProps,
          },
        ],
      ]}
    >
      <PressResponder {...triggerProps} ref={ref} isPressed={state.isOpen}>
        {props.children}
      </PressResponder>
    </Provider>
  );
}
