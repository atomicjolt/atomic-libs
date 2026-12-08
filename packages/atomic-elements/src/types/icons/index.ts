import { ExtendedSize } from "../common";
import { RenderBaseProps } from "../render";
import type { MaterialIcons } from "./materialIcons";

export interface HasIcon {
  /** Material Icon to render */
  icon: MaterialIcons;
  /** The MaterialIcons icon set to use */
  iconVariant?: MaterialIconVariants;
}

export type CanHaveIcon = Partial<HasIcon>;

export interface IconComponentBase<T extends object>
  extends Omit<React.ComponentProps<"i">, "className" | "style" | "children">,
    RenderBaseProps<T> {
  size?: ExtendedSize;
  isDisabled?: boolean;
  isFocusable?: boolean;
}

export type MaterialIconVariants =
  | "default"
  | "outlined"
  | "round"
  | "sharp"
  | "two-tone";

export type MaterialSymbolVariants = "outlined" | "rounded" | "sharp";

export interface MaterialSymbolFontSettingsOptions {
  /** Fill gives you the ability to modify the default icon style. A single icon can render both unfilled and filled states.
   * Fill accepts values between 0 & 1 where 0 is outlined and 1 is completely filled.
   */
  fill?: number;
  /** Weight defines the symbol's stroke weight and ranges between 100 (thin) and 700 (bold) */
  weight?: number;
  /** More granular adjustments to a symbol's thickness  */
  grade?: number;
  /** Optical size adjusts the stroke-weight of an icon with the intention of
   * having the icon look the same at different sizes.
   */
  opticalSize?: number;
}

// The icon names are generated from Google's lists: run `npm run icons:update`.
export type { MaterialIcons } from "./materialIcons";
export type { MaterialSymbols } from "./materialSymbols";
