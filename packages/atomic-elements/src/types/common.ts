import { Key } from "./aria";
import { Placement } from "@react-aria/overlays";

export type Size = "small" | "medium" | "large";
export type ExtendedSize = Size | "auto" | "full";

export interface AriaLabelProps {
  /** Defines a string value that labels the current element. */
  readonly "aria-label"?: string;
  /** Identifies the element (or elements) that labels the current element. */
  readonly "aria-labelledby"?: string;
  /** Identifies the element (or elements) that describes the object. */
  readonly "aria-describedby"?: string;
  /** Identifies the element (or elements) that provide a detailed, extended description for the object. */
  readonly "aria-details"?: string;
}

export interface DomProps {
  /** Unique id for the component */
  readonly id?: string;
}

export interface HasVariant<Variants> {
  /** Visual style of the component. */
  variant?: SuggestStrings<Variants>;
}

export type LoadingProps = {
  /** Whether the component shows its loading state: the content is
   * replaced with a spinner. */
  isLoading?: boolean;
  /** Label announced to screen readers while loading. */
  loadingLabel?: string;
};

export type SuggestStrings<T> = T | (string & {});

export interface DirectionProps {
  $rtl?: boolean;
}

export interface SearchDescriptor {
  /** Column that is currently being searched on */
  column: Key | null;
  /** Search string */
  search: string;
}

export interface DropdownProps {
  /** The maximum height of the dropdown, in pixels. */
  maxHeight?: number;

  /** Where the dropdown opens relative to the field. */
  dropdownPlacement?: Placement;
}
