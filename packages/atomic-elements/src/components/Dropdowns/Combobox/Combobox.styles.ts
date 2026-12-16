import { styled } from "styled-components";
import { SkeletonLoader } from "@components/Feedback/SkeletonLoader";

export const StyledLoadingComboBox = styled(SkeletonLoader)`
  width: var(--size-x);
  max-width: 100%;
  height: var(--input-height, 40px);
  display: block;
`;
