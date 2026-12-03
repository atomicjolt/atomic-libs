import { ArgTypes } from "@storybook/react-vite";
import { createGlobalStyle } from "styled-components";
import { PressEvents } from "@react-aria/interactions";
import { OverlayTriggerProps } from "react-stately";
import { Item, View } from "../src/components";
import { SpacingSteps } from "../src/styles/spacing";
import { ScaleSteps } from "../src/styles/scale";

/*
 * Props-table categories, in display order. Keep to this set so every
 * component's docs group props the same way (see docs/storybook-audit.md, G7):
 * - no category: the component's own key props (variant, size, value, label…)
 * - "State": isDisabled, isReadOnly, isRequired, isInvalid, isLoading
 * - "Selection": selection props on collection components
 * - "Helper Text": label / description / error text on fields
 * - "Events": on* callbacks
 * - "Accessibility": aria-* props
 * - "Render Props": className, style, children
 * Style ($) props are shown separately, in a collapsed section.
 */

export const FieldStateControls: ArgTypes = {
  isDisabled: {
    control: "boolean",
    description: "Whether the field is disabled and can't be interacted with.",
    table: {
      category: "State",
    },
  },
  isRequired: {
    control: "boolean",
    description: "Whether a value is required before the form is submitted.",
    table: {
      category: "State",
    },
  },
  isInvalid: {
    control: "boolean",
    description: "Whether the current value is invalid. Shows the error state.",
    table: {
      category: "State",
    },
  },
  isReadOnly: {
    control: "boolean",
    description: "Whether the value can be selected but not changed.",
    table: {
      category: "State",
    },
  },
};

/**
 * Loading props. Only for components that implement a loading state; many
 * accept these props through FieldInputProps but ignore them.
 */
export const LoadingArgTypes: ArgTypes = {
  isLoading: {
    control: "boolean",
    description: "Whether the component shows its loading state.",
    table: {
      category: "State",
    },
  },
  loadingLabel: {
    control: "text",
    description: "Label announced to screen readers while loading.",
    table: {
      category: "State",
    },
  },
};

export const InputControls: ArgTypes = {
  ...FieldStateControls,
  label: {
    control: "text",
    description: "Label shown with the field.",
    table: {
      category: "Helper Text",
    },
  },
  error: {
    control: "text",
    description: "Error message, shown when the field is invalid.",
    table: {
      category: "Helper Text",
    },
  },
  message: {
    control: "text",
    description: "Help text shown with the field.",
    table: {
      category: "Helper Text",
    },
  },
  placeholder: {
    control: "text",
    description: "Text shown when the field is empty.",
  },
  name: {
    control: "text",
    description: "Name of the field, submitted with form data.",
  },
};

export const TextInputControls: ArgTypes = {
  ...InputControls,
  autoFocus: {
    control: "boolean",
    description: "Whether the field is focused when it first renders.",
  },
  defaultValue: {
    control: false,
    description: "Initial value of an uncontrolled field.",
  },
};

export const PlacementArgType: ArgTypes = {
  placement: {
    control: "select",
    // Every value of react-aria's Placement type.
    options: [
      "bottom",
      "bottom start",
      "bottom end",
      "bottom left",
      "bottom right",
      "top",
      "top start",
      "top end",
      "top left",
      "top right",
      "left",
      "left top",
      "left bottom",
      "right",
      "right top",
      "right bottom",
      "start",
      "start top",
      "start bottom",
      "end",
      "end top",
      "end bottom",
    ],
    description: "Where the overlay is placed relative to its trigger.",
  },
};

export const MultiSelectionArgTypes: ArgTypes = {
  selectionMode: {
    control: "select",
    options: ["single", "multiple", "none"],
    description: "Controls how many items can be selected at once.",
    table: {
      category: "Selection",
    },
  },
  selectionBehavior: {
    control: "select",
    options: ["replace", "toggle"],
    description:
      "Controls how the selection changes when `selectionMode` is `multiple`. `replace` will replace the current selection with the new selection. `toggle` will add or remove the new selection from the current selection.",
    table: {
      category: "Selection",
    },
  },
  defaultSelectedKeys: {
    control: "multi-select",
    options: ["news", "travel", "gaming", "shopping"],
    description: "Array of the selected keys for an uncontrolled component.",
    table: {
      category: "Selection",
    },
  },
  selectedKeys: {
    control: "multi-select",
    options: ["news", "travel", "gaming", "shopping"],
    description: "Array of the selected keys for a controlled component.",
    table: {
      category: "Selection",
    },
  },
  disabledKeys: {
    control: "multi-select",
    options: ["news", "travel", "gaming", "shopping"],
    description: "Keys of the items that should be disabled",
    table: {
      category: "Selection",
    },
  },
  onSelectionChange: {
    action: "onSelectionChange",
    description: "Called when the selection changes",
    table: {
      category: "Selection",
    },
  },
};

export const MultiSelectItemChildren = [
  <Item key="1" id="news">
    News
  </Item>,
  <Item key="2" id="travel">
    Travel
  </Item>,
  <Item key="3" id="gaming">
    Gaming
  </Item>,
  <Item key="4" id="shopping">
    Shopping
  </Item>,
];

export const PressableArgTypes: Record<keyof PressEvents, object> = {
  onPress: {
    action: "onPress",
    description: "Callback when a press event is released over the element.",
    table: {
      category: "Events",
    },
  },
  onPressStart: {
    action: "onPressStart",
    description: "Callback when a press event starts.",
    table: {
      category: "Events",
    },
  },
  onPressEnd: {
    action: "onPressEnd",
    description:
      "Callback when a press event ends. Either by releasing the press or leaving the element.",
    table: {
      category: "Events",
    },
  },
  onPressChange: {
    action: "onPressChange",
    description: "Callback when the pressed state changes.",
    table: {
      category: "Events",
    },
  },
  onPressUp: {
    action: "onPressUp",
    description:
      "Callback when a press event is released over the element, regardless of where it started on that target or not.",
    table: {
      category: "Events",
    },
  },
};

export const FocusEventsArgTypes: ArgTypes = {
  onFocus: {
    action: "onFocus",
    description: "Callback for when the input is focused",
    table: {
      category: "Events",
    },
  },
  onBlur: {
    action: "onBlur",
    description: "Callback for when the input is blurred",
    table: {
      category: "Events",
    },
  },
  onFocusChange: {
    action: "onFocusChange",
    description:
      "Callback for when the focus state changes. Receives `isFocused`.",
    table: {
      category: "Events",
    },
  },
};

export const OverlayTriggerArgTypes: Record<keyof OverlayTriggerProps, object> =
  {
    defaultOpen: {
      control: "boolean",
      description:
        "Whether the overlay should be open by default (uncontrolled)",
    },
    isOpen: {
      control: "boolean",
      description: "Whether the overlay should be open (controlled)",
    },
    onOpenChange: {
      action: "onOpenChange",
      description: "Callback when the overlay open state changes",
      table: {
        category: "Events",
      },
    },
  };

export const AriaLabelArgTypes: ArgTypes = {
  "aria-label": {
    control: "text",
    description: "A label for the current element",
    table: {
      category: "Accessibility",
    },
  },
  "aria-labelledby": {
    control: "text",
    description:
      "The id of the element that serves as the label for the element",
    table: {
      category: "Accessibility",
    },
  },
  "aria-describedby": {
    control: "text",
    description:
      "The id of the element that serves as a description for the element",
    table: {
      category: "Accessibility",
    },
  },
  "aria-details": {
    control: "text",
    description:
      "The id of the element that serves as a details for the element",
    table: {
      category: "Accessibility",
    },
  },
};

export const RenderStylePropsArgTypes: ArgTypes = {
  className: {
    control: "text",
    description: "Class name to apply to the component",
    table: {
      category: "Render Props",
    },
  },
  style: {
    control: "object",
    description: "Style object to apply to the component",
    table: {
      category: "Render Props",
    },
  },
};

export const RenderPropsArgTypes: ArgTypes = {
  ...RenderStylePropsArgTypes,
  children: {
    control: false,
    description: "Children to render",
    table: {
      category: "Render Props",
    },
  },
};

export const PurpleButtonStyles = createGlobalStyle`
.aje-btn--purple {
  --btn-bg-clr: purple;
  --btn-text-clr: white;
  --btn-hover-bg-clr: rgb(179, 13, 179);
  --btn-hover-text-clr: white;
}
`;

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

export const OverflowArgTypes: ArgTypes = {
  $overflow: {
    control: "select",
    options: ["visible", "hidden", "scroll", "auto"],
    description: "Overflow",
    table: {
      category: "Overflow",
    },
  },
  $overflowX: {
    control: "select",
    options: ["visible", "hidden", "scroll", "auto"],
    description: "Overflow X",
    table: {
      category: "Overflow",
    },
  },
  $overflowY: {
    control: "select",
    options: ["visible", "hidden", "scroll", "auto"],
    description: "Overflow Y",
    table: {
      category: "Overflow",
    },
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
  ...OverflowArgTypes,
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

export const BackgroundArgTypes: ArgTypes = {
  $bg: {
    control: "color",
    description:
      "Control the CSS background. Can be either a color from the theme or a valid CSS background value.",
  },
};
