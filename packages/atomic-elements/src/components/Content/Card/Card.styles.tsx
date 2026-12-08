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
`;

export const CardWrapper = styled.div<StyleProps>`
  ${layout}
  ${display}
  ${backgroundColor}

  color: var(--card-text-clr);
  border-radius: var(--card-radius);
  border: var(--card-border);
  box-shadow: var(--card-shadow);

  /* Dividers span the full width of the card, edge to edge */
  --divider-margin-main: var(--card-divider-margin);
  --divider-margin-secondary: calc(var(--card-padding) * -1);

  &.aje-card--raised {
    --card-bg-clr: var(--card-raised-bg-clr);
    --card-border: var(--card-raised-border);
    --card-shadow: var(--card-raised-shadow);
    --card-panel-bg-clr: var(--card-raised-panel-bg-clr);
  }
`;
