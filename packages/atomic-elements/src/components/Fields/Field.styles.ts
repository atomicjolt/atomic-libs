import { styled } from "styled-components";
import mixins from "../../styles/mixins";
import { FloatingInput, TextAreaInputStyles } from "./Field.variants";

export const StyledField = styled.div`
  ${mixins.SizingX}
  ${mixins.FieldStatus}

  & input {
    width: 100%;
  }

  &.aje-input--floating {
    ${FloatingInput}
  }

  &.aje-input__textarea {
    ${TextAreaInputStyles}
  }
`;
