import { setDisplayName } from "@utils/displayName";
import { useRenderProps } from "@hooks/useRenderProps";
import { Text, TextProps } from "@components/Typography/Text";
import { ViewProps } from "@components/Layout/View";
import { Grid, GridProps } from "@components/Layout/Grid";
import {
  CanHaveVariant,
  ElementWrapper,
  RenderBaseProps,
} from "../../../types";
import { Flex, FlexProps } from "../../Layout/Flex";
import { StyledCardPanel, CardWrapper, StyleProps } from "./Card.styles";

export interface CardProps
  extends RenderBaseProps<never>,
    ElementWrapper<HTMLDivElement>,
    CanHaveVariant<"default" | "raised">,
    StyleProps {}

/** Card component groups a set of related pieces of content and actions.
 * `variant="raised"` gives it a raised background and a shadow, for a card
 * floating above the page, such as inside a `Popover`. */
export function Card(props: CardProps) {
  const { children, className, style, variant = "default", ...rest } = props;

  const renderProps = useRenderProps({
    componentClassName: "aje-card",
    children,
    className,
    style,
    variant,
  });

  return (
    <CardWrapper
      $bg="var(--card-bg-clr)"
      $p="var(--card-padding)"
      {...renderProps}
      {...rest}
    />
  );
}

/** Card Panel. Wraps some content within a card */
function CardPanel(props: ViewProps) {
  const { className, style, children, ...rest } = props;

  const renderProps = useRenderProps({
    componentClassName: "aje-card-panel",
    className,
    style,
    children,
  });

  return (
    <StyledCardPanel
      $bg="var(--card-panel-bg-clr)"
      $p="var(--card-panel-padding)"
      $flexGrow="1"
      {...renderProps}
      {...rest}
    />
  );
}

/** Card Stack. Wraps a set of Card.Panel components in a flex container with column direction */
function CardStack(props: FlexProps) {
  return <Flex $gap="var(--card-padding)" $direction="column" {...props} />;
}

/** Card Columns. Wraps a set of Card.Panel components in a flex container */
function CardColumns(props: FlexProps) {
  return <Flex $gap="var(--card-padding)" {...props} />;
}

/** Card Title */
function CardTitle(props: TextProps) {
  return <Text $size="3" $weight="bold" {...props} />;
}

/** Card Header. Wraps Card.Title and optionally some actions. Handles padding */
function CardHeader(props: FlexProps) {
  return (
    <Flex
      $gap="2"
      $p="var(--card-header-padding)"
      $mb="var(--card-padding)"
      $align="center"
      {...props}
    />
  );
}

/** Card Grid. Wraps a set of Card.Panel components in a grid container */
function CardGrid(props: GridProps) {
  return <Grid $gap="var(--card-padding)" {...props} />;
}

Card.Header = CardHeader;
setDisplayName(CardHeader, "Card.Header");
Card.Title = CardTitle;
setDisplayName(CardTitle, "Card.Title");
Card.Panel = CardPanel;
setDisplayName(CardPanel, "Card.Panel");
Card.Columns = CardColumns;
setDisplayName(CardColumns, "Card.Columns");
Card.Stack = CardStack;
setDisplayName(CardStack, "Card.Stack");
Card.Grid = CardGrid;
setDisplayName(CardGrid, "Card.Grid");
