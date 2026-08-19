// Fil: /src/pages/HomePage/HomePage.tsx
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { GoalGrid } from "../../components/GoalGrid/GoalGrid";
import { LogoCellStyled } from "../../components/GoalGrid/GoalGrid.styled";
import { Footer } from "../../components/Footer/Footer";
import { GridSectionStyled } from "./HomePage.styled";
import { goals } from "../../data/goals";
import logo from "../../assets/fn.png";

export const HomePage = () => {
  return (
    <>
      <PageBanner>Verdensmålene</PageBanner>

      <ContentWrapper
        title="Hvad er FN's Verdensmål for bæredygtig udvikling?"
        showTitle={true}
      >
        <p>
          FN's Verdensmål består af 17 mål og 169 delmål og er den til dato
          mest ambitiøse globale udviklingsdagsorden.
        </p>
        <p>
          Verdensmålene for bæredygtig udvikling blev vedtaget af verdens
          stats- og regeringsledere på FN-topmødet i New York den 25.
          september 2015. Det markerede en hidtil uset ambition og
          transformativ udviklingsdagsorden. Målene trådte i kraft den 1.
          januar 2016 og skal frem til 2030 sætte os kurs mod en mere
          bæredygtig verden for både mennesker og planeten, vi bor på.
        </p>
        <p>
          De 17 verdensmål kombinerer og udfolder de 8 tidligere
          årtusindmål, som forpligter alle FN's 193 medlemslande til at
          afskaffe fattigdom og sult i verden, reducere ulighed, sikre god
          uddannelse og bedre sundhed til alle, anstændige jobs og mere
          bæredygtig økonomisk vækst.
        </p>
        <p>
          De fokuserer ligeledes på at fremme fred og stærke institutioner,
          og på at styrke internationale partnerskaber. Den nye dagsorden
          anerkender således, at social, økonomisk og miljømæssig
          udvikling, fred, sikkerhed og internationalt samarbejde er tæt
          forbundne, og at der kræves en integreret indsats for at opnå
          holdbare udviklingsresultater.
        </p>
      </ContentWrapper>

      <GridSectionStyled>
        <h2>FN's 17 verdensmål for bæredygtig udvikling</h2>
        <div className="divider" />

        <GoalGrid goals={goals}>
          <LogoCellStyled>
            <img src={logo} alt="FN's Verdensmål for bæredygtig udvikling" />
          </LogoCellStyled>
        </GoalGrid>
      </GridSectionStyled>

      <Footer />
    </>
  );
};
