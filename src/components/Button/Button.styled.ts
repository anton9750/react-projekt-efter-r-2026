// Fil: /src/components/Button/Button.styled.ts
import styled from "styled-components";

export const ButtonStyled = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.light};
  border: none;
  border-radius: ${({ theme }) => theme.radii.s};
  padding: 10px 18px;
  font-size: ${({ theme }) => theme.fontSizes.s};
  cursor: pointer;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.85;
  }
`;
