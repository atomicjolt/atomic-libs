import mixins from "@styles/mixins";
import { styled } from "styled-components";
import { FloatingDropdown } from "../Field.variants";

export const ComboBoxFieldWrapper = styled.div`
  ${mixins.SizingX}
  ${mixins.FieldStatus}

  &.aje-combobox--floating {
    ${FloatingDropdown}
  }
`;
