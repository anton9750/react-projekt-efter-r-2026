// Fil: /src/components/PageBanner/PageBanner.styled.ts
import styled from "styled-components";

export const PageBannerStyled = styled.div`
  background: ${({ theme }) => theme.colors.background};
  padding: 18px 40px;

  h1 {
    font-size: ${({ theme }) => theme.fontSizes.l};
    font-weight: 700;
    letter-spacing: 0.03em;
    color: ${({ theme }) => theme.colors.dark};
  }
`;
