// Fil: /src/components/GoalGrid/GoalGrid.styled.ts
import styled from "styled-components";

export const GoalGridStyled = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const LogoCellStyled = styled.div`
  aspect-ratio: 1 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  padding: 11px;

  img {
    width: 100%;
    height: auto;
    object-fit: contain;
  }
`;
