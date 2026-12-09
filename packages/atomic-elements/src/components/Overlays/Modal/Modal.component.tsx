import React, { useContext, useRef } from "react";
import { AriaModalOverlayProps, useModalOverlay } from "@react-aria/overlays";
import { useDialog } from "@react-aria/dialog";
import { mergeProps } from "@react-aria/utils";
import { OverlayTriggerState, useOverlayTriggerState } from "react-stately";

import { useContextProps } from "@hooks/useContextProps";
import { useRenderProps } from "@hooks/useRenderProps";
import { OverlayTriggerStateContext } from "../OverlayTrigger/context";

import { BaseModalProps, ModalChildren } from "./Modal.types";
import { ModalContext, ModalTitleContext } from "./Modal.context";
import { ModalWrapper } from "./Modal.styles";
import { ModalOverlay } from "./components/ModalOverlay";
import { ModalHeader } from "./components/ModalHeader";
import { ModalTitle } from "./components/ModalTitle";
import { ModalBody } from "./components/ModalBody";
import { ModalFooter } from "./components/ModalFooter";
import { useManageModalScroll } from "./hooks/useManageModalScroll";

export interface ModalProps extends BaseModalProps {
  children?: ModalChildren;
}

/**
 * A dialog shown over the page, which blocks interaction with the page until
 * it closes. Build its content from `Modal.Header`, `Modal.Title`,
 * `Modal.Body` and `Modal.Footer`, or any content of your own.
 *
 * Open and close it with `isOpen` / `onOpenChange`, or put it in an
 * `OverlayTrigger` with the element that opens it. Escape closes it; clicking
 * outside it doesn't.
 *
 * For a form, wrap `Modal.Body` and `Modal.Footer` in a `<form>` and give the
 * submit button `type="submit"` (see the With Form story).
 *
 * For confirmations and errors, `ConfirmationModal` and `ErrorModal` are
 * ready-made versions.
 */
export function Modal(props: ModalProps) {
  let ref = useRef(null);
  [props, ref] = useContextProps(ModalContext, props, ref);

  const { children, centered = false, isCentered = centered, ...rest } = props;

  const contextState = useContext(OverlayTriggerStateContext);
  const localState = useOverlayTriggerState(props);
  const state = contextState ?? localState;

  if (!state.isOpen) {
    return null;
  }

  return (
    <ModalInternal state={state} isCentered={isCentered} {...rest}>
      {children}
    </ModalInternal>
  );
}

interface ModalInternalProps extends BaseModalProps, AriaModalOverlayProps {
  state: OverlayTriggerState;
  children: ModalChildren;
  triggerRef?: React.RefObject<HTMLElement | null>;
}

function ModalInternal(props: ModalInternalProps) {
  const {
    children,
    className,
    style,
    state,
    isCentered,
    isOpen,
    triggerRef,
    ensureVisible,
    // Overlay state and dismissal props, already handled by
    // useOverlayTriggerState and useModalOverlay. Keep them off the DOM.
    defaultOpen,
    onOpenChange,
    isDismissable,
    isKeyboardDismissDisabled,
    ...rest
  } = props;
  const ref = useRef<HTMLDivElement | null>(null);
  const { modalProps, underlayProps } = useModalOverlay(props, state, ref);
  // role="dialog", labelled by Modal.Title (or by aria-label /
  // aria-labelledby when there's no title).
  const { dialogProps, titleProps } = useDialog(
    {
      id: rest.id,
      "aria-label": rest["aria-label"],
      "aria-labelledby": rest["aria-labelledby"],
      "aria-describedby": rest["aria-describedby"],
    },
    ref
  );

  useManageModalScroll(
    {
      ensureVisible,
      modalRef: ref,
      scrollOptions: {
        behavior: "instant",
        block: "end",
        inline: "nearest",
      },
    },
    state
  );

  const renderProps = useRenderProps({
    componentClassName: "aje-modal",
    children,
    className,
    style,
  });

  return (
    <ModalOverlay isCentered={isCentered} {...underlayProps}>
      <ModalWrapper
        onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
        ref={ref}
        data-placement={isCentered ? "center" : "top"}
        {...rest}
        {...mergeProps(modalProps, dialogProps)}
        {...renderProps}
      >
        <ModalTitleContext.Provider value={titleProps}>
          {typeof children === "function" ? children(state.close) : children}
        </ModalTitleContext.Provider>
      </ModalWrapper>
    </ModalOverlay>
  );
}

/** A `Flex` row for the top of a modal: items centered vertically, with a gap. */
Modal.Header = ModalHeader;

/** A `Heading` (size 5) that grows to fill the header, pushing anything after
 * it, like a close button, to the end. */
Modal.Title = ModalTitle;

/** A `View` for the modal's content, with space above and below. */
Modal.Body = ModalBody;

/** A `Flex` row for the bottom of a modal, with its items (usually buttons)
 * aligned to the end. */
Modal.Footer = ModalFooter;
