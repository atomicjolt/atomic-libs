import { styled } from "styled-components";
import mixins from "../../../styles/mixins";
import { SkeletonLoader } from "../../Feedback/SkeletonLoader";

/** The field around the select: dims it when disabled, like other fields. */
export const StyledSelectField = styled.div`
  ${mixins.FieldStatus}
`;

export const SelectWrapper = styled.div`
  position: relative;
  display: inline-block;

  &::after {
    content: "\\E5C5";
    font-family: "Material Icons";
    position: absolute;
    right: 8px;
    bottom: 8px;
    font-size: 2.4rem;
    line-height: 1;
    color: var(--icon-clr-secondary);
    pointer-events: none;
  }
`;

export const StyledSelect = styled.select`
  ${mixins.Regular}
  --input-width-sm: 120px;
  --input-width-md: 240px;
  --input-width-lg: 360px;

  ${mixins.Border("input")}
  background-color: var(--background-clr);
  min-height: 40px;
  width: 100%;
  padding: 10px 40px 10px 12px;
  font-size: 1.6rem;
  line-height: 1;
  color: var(--text-clr);
  -webkit-appearance: none;
  -moz-appearance: none;
  &::-ms-expand {
    display: none;
  }

  &:focus {
    border-color: var(--border-clr-focus);
    outline: var(--input-outline);
  }
`;

/** Placeholder shown instead of the select while loading. */
export const StyledLoadingSelect = styled(SkeletonLoader)`
  ${mixins.SizingX}
  display: block;
  max-width: 100%;
  height: var(--input-height, 40px);
`;
