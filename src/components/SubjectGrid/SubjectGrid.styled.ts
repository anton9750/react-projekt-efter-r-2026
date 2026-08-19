// Fil: /src/components/SubjectGrid/SubjectGrid.styled.ts
import styled from "styled-components";

export const SubjectGridStyled = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  @media (max-width: 700px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 460px) {
    grid-template-columns: 1fr;
  }
`;
