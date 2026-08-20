// Fil: /src/pages/CustomGoalPage/CustomGoalPage.tsx
import { useState } from "react";
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { Footer } from "../../components/Footer/Footer";
import styled from "styled-components";

const Form = styled.div`
  max-width: 420px;

  label {
    display: block;
    margin-bottom: 5px;
  }

  input {
    width: 100%;
    padding: 10px;
    margin-bottom: 16px;
  }
`;

const PreviewBox = styled.div`
  width: 220px;
  height: 220px;
  background: #00aeef;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  text-align: center;
  color: white;
  font-weight: bold;
`;

export const CustomGoalPage = () => {
  const [text, setText] = useState("");

  return (
    <>
      <PageBanner>BYG DIT EGET MÅL</PageBanner>

      <ContentWrapper showTitle={false}>
        <h2>Mangler der et mål?</h2>

        <p>
          Skriv en tekst herunder for at lave dit eget mål.
        </p>

        <Form>
          <label>Måltekst:</label>

          <input
            type="text"
            placeholder="Indtast titel på mål"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <label>Farvekode:</label>

          <input
            type="text"
            placeholder="Indtast farvekode"
          />
        </Form>

        <PreviewBox>
          {text || "MIN MÅLTEKST"}
        </PreviewBox>
      </ContentWrapper>

      <Footer />
    </>
  );
};