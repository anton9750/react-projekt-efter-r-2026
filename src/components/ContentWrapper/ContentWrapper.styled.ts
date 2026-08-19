// Fil: /src/components/ContentWrapper/ContentWrapper.styled.ts
import styled from "styled-components";

export const ContentWrapperStyled = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 36px 40px;

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.l};
    font-weight: 700;
    margin-bottom: 14px;
  }

  p {
    line-height: 1.6;
    margin-bottom: 12px;
    color: ${({ theme }) => theme.colors.text};
  }
`;
