import { styled } from "styled-components";
import mixins from "../../../styles/mixins";
import { FloatingDropdown } from "../Field.variants";

export const SelectFieldWrapper = styled.div`
  ${mixins.SizingX}
  ${mixins.FieldStatus}

  &.aje-select--floating {
    ${FloatingDropdown}
  }
`;

export const ButtonText = styled.span`
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
