import { styled } from "styled-components";
import { SkeletonLoader } from "@components/Feedback/SkeletonLoader";

export const StyledLoadingMultiSelect = styled(SkeletonLoader)`
  width: var(--size-x);
  max-width: 100%;
  height: var(--input-height, 40px);
  display: block;
`;

export const ButtonText = styled.span`
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
