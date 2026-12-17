import { AriaListBoxProps } from "@react-aria/listbox";
import {
  ExtendedSize,
  RenderChildren,
  RenderStyleProps,
} from "../../../types";

export interface ListBoxProps<T>
  extends Omit<AriaListBoxProps<T>, "children">,
    RenderStyleProps<never> {
  /** The options of the listbox: `Item` and `Section` elements, which may be
   * rendered conditionally or by other components, or a function that renders
   * each object of `items`. */
  children?: RenderChildren<T>;
  /** The size of the listbox
   * @default "medium"
   */
  size?: ExtendedSize;
}
