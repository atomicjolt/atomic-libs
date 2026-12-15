import { styled } from "styled-components";
import mixins from "@styles/mixins";

export const StyledButton = styled.button`
  ${mixins.SizingX}
  ${mixins.Bold}
  ${mixins.FocusVisible(2)}
  padding: var(--btn-padding-vert) var(--btn-padding-horiz);
  border-radius: var(--btn-border-radius);
  font-size: var(--btn-font-size);
  min-height: var(--btn-height);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--btn-icon-gap);
  text-decoration: none;
  transition: background 100ms ease, color 100ms ease, transform 100ms ease,
    box-shadow 100ms ease;

  color: var(--btn-text-clr);
  background-color: var(--btn-bg-clr);
  border: var(--btn-border, none);
  box-shadow: var(--btn-shadow, none);
  --loader-clr: var(--btn-text-clr);

  &:hover {
    cursor: pointer;
    color: var(--btn-hover-text-clr);
    background-color: var(--btn-hover-bg-clr);
    box-shadow: var(--btn-hover-shadow);
  }

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  &[data-pressed] {
    transform: var(--btn-pressed-transform);
  }

  &[data-loading] {
    position: relative;
    color: transparent;

    .aje-spinner,
    .aje-three-dot-loader {
      --loader-clr: var(--btn-text-clr);
      --loader-size: 1em;
    }
  }

  &.aje-btn--primary {
    --btn-text-clr: var(--text-clr-on-accent);
    --btn-bg-clr: var(--accent-clr-fill);
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: var(--accent-clr-fill-hover);
  }

  &.aje-btn--secondary {
    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: var(--background-clr-subtle);
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-subtle-hover);
    --btn-border: var(--border);
  }

  &.aje-btn--link {
    --btn-text-clr: var(--link-text-clr);
    --btn-bg-clr: var(--link-bg-clr);
    --btn-hover-text-clr: var(--link-hover-text-clr);
    --btn-hover-bg-clr: var(--link-hover-bg-clr);
    text-decoration: var(--link-text-decoration);
  }

  &.aje-btn--error {
    --btn-text-clr: var(--text-clr-on-accent);
    --btn-bg-clr: var(--error-clr-fill);
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: var(--error-clr-fill-hover);
  }

  &.aje-btn--success {
    --btn-text-clr: var(--text-clr-on-accent);
    --btn-bg-clr: var(--success-clr-fill);
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: var(--success-clr-fill-hover);
  }

  &.aje-btn--inverted {
    --btn-text-clr: var(--text-clr);
    --btn-bg-clr: var(--background-clr);
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: var(--btn-bg-clr);
    --btn-hover-shadow: var(--shadow-sm);
  }

  &.aje-btn--content {
    --btn-text-clr: var(--text-clr);
    --btn-bg-clr: transparent;
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: transparent;
    --btn-hover-shadow: none;
    --btn-padding-horiz: 0px;
    --btn-padding-vert: 0px;
    --btn-height: auto;
  }

  &.aje-btn--border {
    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: var(--background-clr);
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-hover);
    --btn-border: var(--border);
  }

  &.aje-btn--ghost {
    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: transparent;
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-hover);
    --btn-border: transparent;
  }

  &.aje-btn--dropdown {
    font-weight: normal;
    justify-content: flex-start;
    padding-right: 0.8rem;

    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: var(--background-clr);
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-hover);
    // To match the actual select element
    --btn-border: 1px solid var(--input-border-clr);
    --btn-pressed-transform: translateY(0px);
  }

  &.aje-btn--dropdown-ghost {
    font-weight: normal;
    justify-content: flex-start;
    padding-right: 0.8rem;

    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: transparent;
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-hover);
    --btn-border: none;
    --btn-pressed-transform: translateY(0px);
  }

  & > i {
    color: inherit;
    font-size: var(--btn-icon-size) !important;
    margin-left: calc(var(--btn-padding-horiz) / -2.5);
  }
`;
