import { css } from "styled-components";
import mixins from "../../styles/mixins";
import { StyledComboInput } from "./ComboInput/ComboInput.styles";

// Styles of the field inputs built on these fields (TextInput, ComboBox,
// CustomSelect...). They live on the field wrappers, so that an input can
// render its field directly and pass className and style through to it, but
// each is scoped to a class that only that input adds: on a bare field they
// do nothing.

/** The floating label of a text or number input: `.aje-input--floating`. */
export const FloatingInput = css`
  --input-transition: 100ms ease;
  --floating-font-size: 1.6rem;

  label {
    ${mixins.Regular}
    z-index: 2;
    position: absolute;
    top: 50%;
    left: calc(1em - 4px);
    transform: translateY(-50%);
    background-color: var(--input-bg-clr);
    color: var(--floating-label-clr);
    text-align: center;
    transition: 200ms ease;
    font-size: var(--floating-font-size);
    pointer-events: none;
    padding: 1px 4px;
  }

  input:focus {
    --input-border-clr: var(--border-clr-focus);
    --input-bg-clr: var(--background-clr);
    box-shadow: 0 0 0 1px var(--input-border-clr);
    outline: none;
  }

  input:focus ~ label,
  &[data-has-value] label,
  ${StyledComboInput}:focus-within ~ label {
    top: 0px;
    left: 1em;
    --floating-font-size: 1.3rem;
    --input-bg-clr: var(--background-clr);
    --floating-label-clr: var(--text-clr);
  }

  input:hover {
    box-shadow: 0 0 0 1px var(--input-border-clr);
  }

  ${StyledComboInput} input:hover {
    box-shadow: none;
  }

  &[data-invalid] {
    --input-border-clr: var(--error-clr-hover);

    input:not(:placeholder-shown) ~ label,
    input:focus ~ label,
    ${StyledComboInput}:focus-within ~ label {
      --floating-label-clr: var(--error-clr);
    }
  }
`;

/** The floating label of a dropdown: `.aje-combobox--floating`,
 * `.aje-select--floating` and `.aje-multiselect--floating`. */
export const FloatingDropdown = css`
  --floating-label-clr: var(--text-clr-secondary);

  label {
    ${mixins.Regular}
    --floating-font-size: 1.5rem;
    --dropdown-bg-clr: var(--background-clr);
    --floating-label-clr: var(--text-clr);

    z-index: 2;
    position: absolute;
    transform: translateY(60%);
    color: var(--floating-label-clr);
    text-align: center;
    transition: 200ms ease;
    font-size: var(--floating-font-size);
    pointer-events: none;
    padding: 1px 4px;
    top: 0px;
    left: 1em;
  }

  &[data-has-value] {
    label {
      --floating-font-size: 1.4rem;
      transform: translateY(-50%);
      background-color: var(--dropdown-bg-clr);
    }
  }
`;

/** The sizes and resizing of TextAreaInput: `.aje-input__textarea`. */
export const TextAreaInputStyles = css`
  --size-sm-x: 200px;
  --size-md-x: 300px;
  --size-lg-x: 600px;

  --size-sm-y: 100px;
  --size-md-y: 200px;
  --size-lg-y: 300px;

  &.is-small {
    width: var(--size-sm-x);
    min-height: var(--size-sm-y);
    --textarea-height: calc(var(--size-sm-y) - 21px);
  }

  &.is-medium {
    width: var(--size-md-x);
    min-height: var(--size-md-y);
    --textarea-height: calc(var(--size-md-y) - 21px);
  }

  &.is-large {
    width: var(--size-lg-x);
    min-height: var(--size-lg-y);
    --textarea-height: calc(var(--size-lg-y) - 21px);
  }

  &.is-full {
    width: var(--size-full-x);
    min-height: var(--size-full-y);
    --textarea-height: calc(var(--size-full-y) - 21px);
  }

  &[data-resize="horizontal"] textarea {
    resize: horizontal;
  }

  &[data-resize="vertical"] textarea {
    resize: vertical;
  }

  &[data-resize="both"] textarea {
    resize: both;
  }
`;
