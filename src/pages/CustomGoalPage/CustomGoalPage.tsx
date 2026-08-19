// Fil: /src/pages/CustomGoalPage/CustomGoalPage.tsx
import { useState } from "react";
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { Footer } from "../../components/Footer/Footer";
import styled from "styled-components";

const BuilderLayout = styled.div`
  display: flex;
  gap: 48px;
  align-items: flex-start;
  flex-wrap: wrap;
  margin-top: 8px;
`;

const FormColumn = styled.div`
  flex: 1;
  min-width: 280px;
  max-width: 420px;
`;

const FormRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;

  label {
    min-width: 90px;
    font-size: ${({ theme }) => theme.fontSizes.s};
    color: ${({ theme }) => theme.colors.text};
  }

  input {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radii.s};
    font-size: ${({ theme }) => theme.fontSizes.s};
    font-family: inherit;

    &::placeholder {
      color: #aaa;
    }

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.primary};
    }
  }
`;

const PreviewBox = styled.div<{ $bg: string }>`
  width: 220px;
  height: 220px;
  background: ${({ $bg }) => $bg};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  text-align: center;
  color: #fff;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  word-break: break-word;
  flex-shrink: 0;
`;

const Intro = styled.p`
  margin-bottom: 24px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.text};
`;

function isValidHex(value: string) {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value);
}

export const CustomGoalPage = () => {
  const [text, setText] = useState("");
  const [color, setColor] = useState("");

  const previewColor = isValidHex(color) ? color : "#00AEEF";
  const previewText = text.trim() || "MIN MÅLTEKST";

  return (
    <>
      <PageBanner>BYG DIT EGET MÅL</PageBanner>
      <ContentWrapper showTitle={false}>
        <h2 style={{ marginBottom: 8 }}>Mangler der et mål?</h2>
        <Intro>
          Med tekst feltet herunder kan du bygge dit eget mål og give det en
          bestemt farve.
        </Intro>

        <BuilderLayout>
          <FormColumn>
            <FormRow>
              <label htmlFor="maaltekst">Måltekst:</label>
              <input
                id="maaltekst"
                type="text"
                placeholder="Indtast titel på mål"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </FormRow>
            <FormRow>
              <label htmlFor="farvekode">Farvekode:</label>
              <input
                id="farvekode"
                type="text"
                placeholder="Indtast farvekode i heximal værdi"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </FormRow>
          </FormColumn>

          <PreviewBox $bg={previewColor}>{previewText}</PreviewBox>
        </BuilderLayout>
      </ContentWrapper>
      <Footer />
    </>
  );
};
