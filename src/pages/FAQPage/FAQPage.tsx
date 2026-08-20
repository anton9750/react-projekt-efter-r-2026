// Fil: /src/pages/FAQPage/FAQPage.tsx
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { Footer } from "../../components/Footer/Footer";
import styled from "styled-components";

const FaqSection = styled.div`
  margin-bottom: 28px;

  h3 {
    font-size: ${({ theme }) => theme.fontSizes.m};
    font-weight: 700;
    margin-bottom: 8px;
    color: ${({ theme }) => theme.colors.dark};
  }

  p {
    line-height: 1.65;
    margin-bottom: 10px;
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const FAQPage = () => {
  return (
    <>
      <PageBanner>FAQ</PageBanner>

      <ContentWrapper showTitle={false}>

        <FaqSection>
          <h3>Hvad er verdensmålene?</h3>
          <p>
            Den 25. september 2015 vedtog FN&apos;s medlemslande verdensmålene
            for bæredygtig udvikling, som gælder frem til 2030. De 17
            verdensmål har 169 delmål og 230 globale indikatorer.
          </p>
          <p>
            Med verdensmålene sigter vi efter at være den første generation,
            som kan udrydde fattigdom og tackle klimaudfordringerne.
          </p>
        </FaqSection>

        <FaqSection>
          <h3>Hvordan blev verdensmålene udviklet?</h3>
          <p>
            Det er FN&apos;s 193 medlemsstater, som i fællesskab har udviklet
            verdensmålene. Processen involverede blandt andet regeringer,
            forskere, civilsamfundet og borgere.
          </p>
        </FaqSection>

        <FaqSection>
          <h3>Hvem har ansvaret for, at verdensmålene realiseres?</h3>
          <p>
            Hvis verdensmålene skal indfries, skal alle dele af samfundet
            inkluderes. Verdensmålene er for alle, og alle skal deltage aktivt
            i arbejdet.
          </p>
        </FaqSection>

        <FaqSection>
          <h3>Hvordan skal arbejdet med verdensmålene følges op?</h3>
          <p>
            FN har udviklet indikatorer til måling af verdensmålene på globalt
            plan. Hvert land skal også udvikle nationale indikatorer og metoder
            til at måle arbejdet.
          </p>
        </FaqSection>

        <FaqSection>
          <h3>Hvordan hænger verdensmålene sammen?</h3>
          <p>
            De 17 verdensmål hænger sammen. Ved at opfylde ét mål kan man gøre
            det lettere at opfylde andre mål.
          </p>
        </FaqSection>

        <FaqSection>
          <h3>Hvorfor er det vigtigt, at alle kender verdensmålene?</h3>
          <p>
            Når flere mennesker kender verdensmålene, bliver det lettere at
            samle kræfterne og skabe bedre forudsætninger for at realisere
            målene.
          </p>
        </FaqSection>

        <FaqSection>
          <h3>Hvordan kan du selv bidrage til en bæredygtig udvikling?</h3>
          <p>
            Alle kan bidrage til en bedre fremtid. Du kan blandt andet spare på
            vand og energi, sortere affald og engagere dig i dit lokalsamfund.
          </p>
        </FaqSection>

      </ContentWrapper>

      <Footer />
    </>
  );
};