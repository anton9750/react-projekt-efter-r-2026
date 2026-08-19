// Fil: /src/pages/ErrorPage/ErrorPage.tsx
import { Link } from "react-router-dom";
import { PageBanner } from "../../components/PageBanner/PageBanner";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { Footer } from "../../components/Footer/Footer";

export const ErrorPage = () => {
  return (
    <>
      <PageBanner>404</PageBanner>
      <ContentWrapper title="Siden blev ikke fundet">
        <p>
          Den side, du leder efter, findes ikke, eller er blevet flyttet.
        </p>
        <p>
          <Link to="/">Gå tilbage til forsiden</Link>
        </p>
      </ContentWrapper>
      <Footer />
    </>
  );
};
