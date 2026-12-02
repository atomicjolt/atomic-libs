import { styled } from "styled-components";
import { backgroundColor, BackgroundColorProps } from "@styles/colors";
import { display, DisplayProps, layout, LayoutProps } from "@styles/layout";

export type StyleProps = LayoutProps & DisplayProps & BackgroundColorProps;

export const StyledCardPanel = styled.div<StyleProps>`
  ${layout}
  ${display}
  ${backgroundColor}

  color: var(--card-panel-text-clr);
  border-radius: var(--card-panel-radius);
  border: var(--card-panel-border);
  box-shadow: var(--card-panel-shadow);

  /* Dividers inside a panel span the panel's full width */
  --divider-margin-secondary: calc(var(--card-panel-padding) * -1);
`;

export const CardWrapper = styled.div<StyleProps>`
  ${layout}
  ${display}
  ${backgroundColor}

  color: var(--card-text-clr);
  border-radius: var(--card-radius);
  border: var(--card-border);
  box-shadow: var(--card-shadow);

  &.aje-card--raised {
    --card-bg-clr: var(--card-raised-bg-clr);
    --card-shadow: var(--card-raised-shadow);
  }

  /* Dividers between panels span the card's full width */
  --divider-margin-secondary: calc(var(--card-padding) * -1);
`;
