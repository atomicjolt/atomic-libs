import { useContext } from "react";
import { mergeProps } from "@react-aria/utils";
import { Heading, HeadingProps } from "@components/Typography/Heading";
import { ModalTitleContext } from "../Modal.context";

interface ModalTitleProps extends HeadingProps {}

export function ModalTitle(props: ModalTitleProps) {
  // The dialog's title props (its id), so the dialog is labelled by it.
  const titleProps = useContext(ModalTitleContext);
  return (
    <Heading
      $size="5"
      style={{ flexGrow: "1" }}
      {...mergeProps(titleProps, props)}
    />
  );
}

ModalTitle.displayName = "Modal.Title";
