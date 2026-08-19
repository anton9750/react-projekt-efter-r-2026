// Fil: /src/components/GoalCard/GoalCard.styled.ts
import styled from "styled-components";
import { Link } from "react-router-dom";

export const GoalCardStyled = styled(Link)`
  display: block;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.s};
  transition: transform 0.2s ease;
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &:hover {
    transform: translateY(-4px);
  }
`;
