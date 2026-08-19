// Fil: /src/pages/EducationPage/EducationPage.tsx
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { SubjectGrid } from "../../components/SubjectGrid/SubjectGrid";
import { Footer } from "../../components/Footer/Footer";
import { subjects } from "../../data/subjects";

export const EducationPage = () => {
  return (
    <>
      <PageBanner>Undervisning</PageBanner>
      <ContentWrapper showTitle={false}>
        <p>
          Her finder du inspiration til din undervisning i form af
          introducerende øvelser, der kan bruges til at sætte verdensmålene i
          spil sammen med dine elever. Øvelserne er udarbejdet på baggrund af
          bogen "Bliver verden bedre" og kernestof i fagene.
        </p>
        <SubjectGrid subjects={subjects} />
      </ContentWrapper>
      <Footer />
    </>
  );
};
