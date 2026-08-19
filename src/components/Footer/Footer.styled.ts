// Fil: /src/components/Footer/Footer.styled.ts
import styled from "styled-components";

export const FooterStyled = styled.footer`
  background: ${({ theme }) => theme.colors.darkBlue};
  color: ${({ theme }) => theme.colors.light};
  margin-top: 40px;
  padding: 40px;

  .footer-grid {
    display: grid;
    grid-template-columns: 1.4fr 1fr;
    gap: 40px;
    max-width: 1100px;
    margin: 0 auto;

    @media (max-width: 700px) {
      grid-template-columns: 1fr;
    }
  }

  h3 {
    font-size: ${({ theme }) => theme.fontSizes.s};
    letter-spacing: 0.05em;
    margin-bottom: 14px;
  }

  p {
    font-size: ${({ theme }) => theme.fontSizes.xs};
    line-height: 1.6;
    color: rgba(255, 255, 255, 0.85);
    margin-bottom: 10px;
  }

  .newsletter-form {
    display: flex;
    gap: 8px;
    margin-top: 10px;
    flex-wrap: wrap;

    input {
      flex: 1;
      min-width: 160px;
      padding: 8px 10px;
      border: none;
      border-radius: ${({ theme }) => theme.radii.s};
    }
  }

  .org-logos {
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-top: 10px;

    img {
      max-height: 60px;
      width: auto;
      background: ${({ theme }) => theme.colors.light};
      padding: 6px 10px;
      border-radius: ${({ theme }) => theme.radii.s};
    }
  }

  .countdown {
    margin-top: 24px;
    font-size: ${({ theme }) => theme.fontSizes.xs};
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    padding-top: 16px;
  }
`;
