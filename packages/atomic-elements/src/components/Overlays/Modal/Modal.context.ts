import { createContext } from "react";
import type { DOMAttributes } from "@react-types/shared";
import { ModalProps } from ".";
import { createComponentContext } from "@utils/index";

export const ModalContext = createComponentContext<ModalProps>();

/** Props from `useDialog` for the modal's title (its id), read only by
 * `Modal.Title`, so other headings in the modal don't get them. */
export const ModalTitleContext = createContext<DOMAttributes>({});
