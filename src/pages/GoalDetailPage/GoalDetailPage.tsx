// Fil: /src/pages/GoalDetailPage/GoalDetailPage.tsx
import { useState } from "react";
import { useParams } from "react-router-dom";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { Footer } from "../../components/Footer/Footer";
import { getGoalById } from "../../data/goals";
import { ErrorPage } from "../ErrorPage/ErrorPage";
import {
  GoalHeroStyled,
  BackLinkStyled,
  VideoModalOverlayStyled,
  VideoModalStyled,
} from "./GoalDetailPage.styled";
import { Link } from "react-router-dom";

export const GoalDetailPage = () => {
  // useParams henter de dynamiske dele af URL'en - her :goal_id fra
  // routen "/goal/:goal_id", som vi definerede i AppRouter.
  const { goal_id } = useParams();
  const goal = getGoalById(Number(goal_id));

  // Styrer om videomodalen er åben eller lukket.
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  // Hvis id'et i URL'en ikke matcher et af de 17 mål, viser vi ErrorPage.
  if (!goal) {
    return <ErrorPage />;
  }

  const { id, title, image, color, description, videoUrl } = goal;

  return (
    <>
      <BackLinkStyled>
        <Link to="/">← Tilbage til alle verdensmål</Link>
      </BackLinkStyled>

      <GoalHeroStyled $color={color}>
        <button
          type="button"
          className="image-button"
          onClick={() => setIsVideoOpen(true)}
          aria-label={`Afspil video om verdensmål ${id}: ${title}`}
        >
          <img src={image} alt={`Verdensmål ${id}: ${title}`} />
          <span className="play-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="white">
              <circle cx="12" cy="12" r="11" fill="rgba(0,0,0,0.45)" />
              <path d="M9.5 7.5v9l8-4.5-8-4.5z" fill="white" />
            </svg>
          </span>
        </button>
        <div>
          <p className="goal-number">Verdensmål {id}</p>
          <h1>{title}</h1>
        </div>
      </GoalHeroStyled>

      <ContentWrapper title="Om målet" showTitle>
        <p>{description}</p>
      </ContentWrapper>

      {isVideoOpen && (
        <VideoModalOverlayStyled onClick={() => setIsVideoOpen(false)}>
          <VideoModalStyled onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="close-button"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Luk video"
            >
              ✕
            </button>
            <div className="video-wrapper">
              <iframe
                src={`${videoUrl}?autoplay=1`}
                title={`Video om verdensmål ${id}: ${title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </VideoModalStyled>
        </VideoModalOverlayStyled>
      )}

      <Footer />
    </>
  );
};
