// Fil: /src/pages/HomePage/HomePage.styled.ts
import styled from "styled-components";

export const GridSectionStyled = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 40px 40px;

  h2 {
    text-align: center;
    font-size: ${({ theme }) => theme.fontSizes.l};
    font-weight: 700;
    letter-spacing: 0.03em;
    margin-bottom: 6px;
  }

  .divider {
    width: 40px;
    height: 3px;
    background: ${({ theme }) => theme.colors.primary};
    margin: 0 auto 24px;
  }
`;
