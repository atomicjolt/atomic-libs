import { styled } from "styled-components";
import mixins from "@styles/mixins";
import { FloatingDropdown } from "../Field.variants";

export const MultiSelectFieldWrapper = styled.div`
  ${mixins.SizingX}
  ${mixins.FieldStatus}

  &.aje-multiselect--floating {
    ${FloatingDropdown}
  }
`;
