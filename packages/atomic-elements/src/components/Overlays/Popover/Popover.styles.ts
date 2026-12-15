import { scale } from "@styles/animations";
import { styled } from "styled-components";

export const PopoverUnderlay = styled.div`
  position: fixed;
  inset: 0;
`;

export const PopoverContent = styled.div<{
  $transformOrigin: React.CSSProperties["transformOrigin"];
}>`
  min-height: var(--popover-min-height, 80px);
  box-shadow: var(--popover-box-shadow, none);
  border-radius: var(--popover-radius, 0px);
  border: var(--popover-border, none);
  background-color: var(--popover-bg-clr, transparent);
  padding: var(--popover-padding, 0);
  overflow-y: auto;
  overflow-x: hidden;

  transform-origin: ${({ $transformOrigin }) => $transformOrigin || "top"};

  /* Transparent until React Aria has placed it for its real size, then
     scales in from where it ends up. Not visibility: hidden, which would
     stop a menu focusing its first item as it opens. */
  &:not([data-positioned]) {
    opacity: 0;
  }
  &[data-positioned] {
    animation: ${scale} 0.2s ease-in-out;
  }

  &.aje-popover--listbox {
    --popover-min-height: var(--listbox-item-height);
    --popover-box-shadow: var(--listbox-box-shadow);
    --popover-radius: var(--listbox-border-radius);
  }

  &.aje-popover--menu {
    --popover-min-height: var(--menu-item-height);
    --popover-box-shadow: var(--menu-box-shadow);
    --popover-radius: var(--menu-border-radius);
  }

  /* A general-purpose surface for content of your own. */
  &.aje-popover--popup {
    --popover-min-height: auto;
    --popover-bg-clr: var(--popup-bg-clr);
    --popover-border: var(--popup-border);
    --popover-radius: var(--popup-radius);
    --popover-box-shadow: var(--popup-shadow);
    --popover-padding: var(--popup-padding);
  }

  /* A raised Card as the surface. The card draws its own background, border
     and shadow; the popover only positions it. The popover's overflow would
     clip the card's shadow, so the card scrolls instead. */
  &:has(> .aje-card--raised) {
    --popover-min-height: auto;
    overflow: visible;

    & > .aje-card--raised {
      max-height: inherit;
      overflow-y: auto;
    }
  }

  &.aje-popover--datepicker {
    --popover-min-height: auto;
    --popover-box-shadow: var(--shadow-md);
    --popover-radius: 5px;
    --popover-border: 1px solid var(--border-clr);
  }
`;
