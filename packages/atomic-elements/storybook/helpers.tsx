import { ArgTypes } from "@storybook/react-vite";
import { OverlayTriggerProps } from "react-stately";
import { SpacingSteps } from "../src/styles/spacing";
import { ScaleSteps } from "../src/styles/scale";

/*
 * Shared argTypes for stories. Docgen documents every prop: its description
 * comes from the component's JSDoc, its control from its type, and its
 * category from .storybook/utils/argTypes.mts. So these helpers only add
 * what docgen can't know:
 * - demo `options` that match the stories' items
 * - dropdowns for the $ style props, whose `SuggestStrings` types give
 *   docgen no list of values
 * - a better description where React Aria's own JSDoc is wrong or vague
 *
 * Props-table categories, in display order:
 * - no category: the component's own key props (variant, size, value, label…)
 * - "State": isDisabled, isReadOnly, isRequired, isInvalid, isLoading
 * - "Selection": selection props on collection components
 * - "Helper Text": label / description / error text on fields
 * - "Events": on* callbacks
 * - "Accessibility": aria-* props
 * - "Formatting": Intl number, date and list format options
 * - "Positioning": overlay offsets, flipping and boundaries
 * - "Render Props": className, style
 * - "Advanced": rarely used DOM and React Aria props
 * Style ($) props are shown separately, in a collapsed section.
 *
 * To keep a prop with the key props, give it `table: { category: "" }`.
 *
 * Callbacks: pass `fn()` from storybook/test in the story's `args`. It logs
 * to the Actions panel and lets a play function assert the call.
 */

/** Demo keys for the selection controls, matching the stories' items. */
const DEMO_KEYS = ["news", "travel", "gaming", "shopping"];

export const MultiSelectionArgTypes: ArgTypes = {
  selectionBehavior: {
    // React Aria's description says only "How multiple selection should
    // behave in the collection."
    description:
      "Controls how the selection changes when `selectionMode` is `multiple`. `replace` will replace the current selection with the new selection. `toggle` will add or remove the new selection from the current selection.",
  },
  defaultSelectedKeys: { control: "multi-select", options: DEMO_KEYS },
  selectedKeys: { control: "multi-select", options: DEMO_KEYS },
  disabledKeys: { control: "multi-select", options: DEMO_KEYS },
};

export const OverlayTriggerArgTypes: Partial<
  Record<keyof OverlayTriggerProps, object>
> = {
  isOpen: {
    // React Aria's JSDoc says "open by default (controlled)".
    description: "Whether the overlay is open (controlled).",
  },
};

export const PaddingArgTypes: ArgTypes = {
  $p: {
    control: "select",
    options: SpacingSteps,
    description: "Padding",
    table: {
      category: "Padding",
    },
  },
  $pt: {
    control: "select",
    options: SpacingSteps,
    description: "Padding Top",
    table: {
      category: "Padding",
    },
  },
  $pr: {
    control: "select",
    options: SpacingSteps,
    description: "Padding Right",
    table: {
      category: "Padding",
    },
  },
  $pb: {
    control: "select",
    options: SpacingSteps,
    description: "Padding Bottom",
    table: {
      category: "Padding",
    },
  },
  $pl: {
    control: "select",
    options: SpacingSteps,
    description: "Padding Left",
    table: {
      category: "Padding",
    },
  },
  $px: {
    control: "select",
    options: SpacingSteps,
    description: "Padding Horizontal",
    table: {
      category: "Padding",
    },
  },
  $py: {
    control: "select",
    options: SpacingSteps,
    description: "Padding Vertical",
    table: {
      category: "Padding",
    },
  },
};

export const MarginArgTypes: ArgTypes = {
  $m: {
    control: "select",
    options: SpacingSteps,
    description: "Margin",
    table: {
      category: "Margin",
    },
  },
  $mt: {
    control: "select",
    options: SpacingSteps,
    description: "Margin Top",
    table: {
      category: "Margin",
    },
  },
  $mr: {
    control: "select",
    options: SpacingSteps,
    description: "Margin Right",
    table: {
      category: "Margin",
    },
  },
  $mb: {
    control: "select",
    options: SpacingSteps,
    description: "Margin Bottom",
    table: {
      category: "Margin",
    },
  },
  $ml: {
    control: "select",
    options: SpacingSteps,
    description: "Margin Left",
    table: {
      category: "Margin",
    },
  },
  $mx: {
    control: "select",
    options: SpacingSteps,
    description: "Margin Horizontal",
    table: {
      category: "Margin",
    },
  },
  $my: {
    control: "select",
    options: SpacingSteps,
    description: "Margin Vertical",
    table: {
      category: "Margin",
    },
  },
};

export const SpacingArgTypes: ArgTypes = {
  ...PaddingArgTypes,
  ...MarginArgTypes,
};

export const WidthArgTypes: ArgTypes = {
  $width: {
    control: "text",
    description: "Width",
    table: {
      category: "Dimensions",
    },
  },
  $minWidth: {
    control: "text",
    description: "Minimum Width",
    table: {
      category: "Dimensions",
    },
  },
  $maxWidth: {
    control: "text",
    description: "Maximum Width",
    table: {
      category: "Dimensions",
    },
  },
};

export const HeightArgTypes: ArgTypes = {
  $height: {
    control: "text",
    description: "Height",
    table: {
      category: "Dimensions",
    },
  },
  $minHeight: {
    control: "text",
    description: "Minimum Height",
    table: {
      category: "Dimensions",
    },
  },
  $maxHeight: {
    control: "text",
    description: "Maximum Height",
    table: {
      category: "Dimensions",
    },
  },
};

export const DimensionsArgTypes: ArgTypes = {
  ...WidthArgTypes,
  ...HeightArgTypes,
};

export const PositionArgTypes: ArgTypes = {
  $position: {
    control: "select",
    options: ["static", "relative", "absolute", "fixed", "sticky"],
    description: "Position",
    table: {
      category: "Position",
    },
  },
  $top: {
    control: "text",
    description: "Top",
    table: {
      category: "Position",
    },
  },
  $right: {
    control: "text",
    description: "Right",
    table: {
      category: "Position",
    },
  },
  $bottom: {
    control: "text",
    description: "Bottom",
    table: {
      category: "Position",
    },
  },
  $left: {
    control: "text",
    description: "Left",
    table: {
      category: "Position",
    },
  },
};

export const FlexArgTypes: ArgTypes = {
  $display: {
    control: "select",
    options: ["flex", "inline-flex", "none"],
  },
  $direction: {
    control: "select",
    options: ["row", "column", "row-reverse", "column-reverse"],
  },
  $wrap: {
    control: "select",
    options: ["nowrap", "wrap", "wrap-reverse"],
  },
  $justify: {
    control: "select",
    options: [
      "start",
      "end",
      "center",
      "space-between",
      "space-around",
      "space-evenly",
      "left",
      "right",
    ],
  },
  $align: {
    control: "select",
    options: ["stretch", "start", "end", "center", "baseline"],
  },
  $gap: {
    control: "select",
    options: SpacingSteps,
  },
  $gapX: {
    control: "select",
    options: SpacingSteps,
  },
  $gapY: {
    control: "select",
    options: SpacingSteps,
  },
};

export const FlexItemArgTypes: ArgTypes = {
  $flexGrow: {
    control: "text",
    description: "Flex Grow",
    table: {
      category: "Flex Item",
    },
  },
  $flexShrink: {
    control: "text",
    description: "Flex Shrink",
    table: {
      category: "Flex Item",
    },
  },
  $flexBasis: {
    control: "text",
    description: "Flex Basis",
    table: {
      category: "Flex Item",
    },
  },
  $flexAlign: {
    control: "select",
    options: ["auto", "start", "end", "center", "baseline", "stretch"],
    description: "Align Self",
    table: {
      category: "Flex Item",
    },
  },
  $flexOrder: {
    control: "text",
    description: "Order",
    table: {
      category: "Flex Item",
    },
  },
};

export const GridItemArgTypes: ArgTypes = {
  $gridArea: {
    control: "text",
    description: "Grid Area",
    table: {
      category: "Grid",
    },
  },
  $gridRow: {
    control: "text",
    description: "Grid Row",
    table: {
      category: "Grid",
    },
  },
  $gridRowStart: {
    control: "text",
    description: "Grid Row Start",
    table: {
      category: "Grid",
    },
  },
  $gridRowEnd: {
    control: "text",
    description: "Grid Row End",
    table: {
      category: "Grid",
    },
  },
  $gridColumn: {
    control: "text",
    description: "Grid Column",
    table: {
      category: "Grid",
    },
  },
  $gridColumnStart: {
    control: "text",
    description: "Grid Column Start",
    table: {
      category: "Grid",
    },
  },
  $gridColumnEnd: {
    control: "text",
    description: "Grid Column End",
    table: {
      category: "Grid",
    },
  },
};

export const LayoutArgTypes: ArgTypes = {
  ...SpacingArgTypes,
  ...DimensionsArgTypes,
  ...PositionArgTypes,
  ...FlexItemArgTypes,
  ...GridItemArgTypes,
};

export const TypographyArgTypes: ArgTypes = {
  $size: {
    control: "select",
    options: ScaleSteps,
    description:
      "Controls the size of the text. Can either be a scale step or a valid CSS value.",
  },
  $align: {
    control: "select",
    options: ["left", "center", "right", "justify"],
  },
  $letterSpacing: {
    control: "select",
    options: ScaleSteps,
    description:
      "Controls the space between characters. Can either be a scale step or a valid CSS value. When not set, the value is set by the $size prop.",
  },
  $lineHeight: {
    control: "select",
    options: ScaleSteps,
    description:
      "Controls the space between lines. Can either be a scale step or a valid CSS value. When not set, the value is set by the $size prop.",
  },
  $weight: {
    control: "select",
    options: ["light", "regular", "medium", "bold"],
    description: "Controls the weight of the text.",
  },
  $truncate: {
    control: "boolean",
    description:
      "Truncates the text with an ellipsis when it overflows its container ",
  },
  $wrap: {
    control: "select",
    options: ["nowrap", "pretty", "balanced"],
    description: "Controls the wrapping of the text.",
  },
  $decoration: {
    control: "select",
    options: ["none", "underline"],
    description: "Controls the text decoration.",
  },
  $transform: {
    control: "select",
    options: [
      "uppercase",
      "lowercase",
      "capitalize",
      "none",
      "full-width",
      "full-size-kana",
    ],
    description: "Controls the text transformation.",
  },
  $clamp: {
    control: "select",
    options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    description: "Clamp the text content after this number of lines",
  },
};

export const ColorArgTypes: ArgTypes = {
  $color: {
    control: "color",
    description:
      "Text Color. Can be either a color from the theme or a valid CSS color value.",
  },
};

export const BackgroundArgTypes: ArgTypes = {
  $bg: {
    control: "color",
    description:
      "Control the CSS background. Can be either a color from the theme or a valid CSS background value.",
  },
};
