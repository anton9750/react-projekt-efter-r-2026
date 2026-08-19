// Fil: /src/components/Header/Header.styled.ts
import styled from "styled-components";

export const HeaderStyled = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 40px;
  border-bottom: 3px solid ${({ theme }) => theme.colors.primary};
  flex-wrap: wrap;
  gap: 12px;

  .logo {
    height: 42px;
  }
`;

export const NavStyled = styled.nav`
  ul {
    display: flex;
    align-items: center;
    gap: 26px;
    flex-wrap: wrap;
  }

  a {
    font-size: ${({ theme }) => theme.fontSizes.s};
    font-weight: 600;
    letter-spacing: 0.02em;
    color: ${({ theme }) => theme.colors.dark};

    &:hover {
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  a.active {
    color: ${({ theme }) => theme.colors.primary};
  }
`;
