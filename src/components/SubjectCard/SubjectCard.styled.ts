// Fil: /src/components/SubjectCard/SubjectCard.styled.ts
import styled from "styled-components";

export const SubjectCardStyled = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  padding: 20px;
  background: ${({ $color }) => $color};
  border-radius: ${({ theme }) => theme.radii.s};
  text-align: center;

  span {
    color: ${({ theme }) => theme.colors.light};
    font-size: ${({ theme }) => theme.fontSizes.l};
    font-weight: 700;
    letter-spacing: 0.03em;
  }
`;
