// Fil: /src/pages/GoalDetailPage/GoalDetailPage.styled.ts
import styled from "styled-components";

export const GoalHeroStyled = styled.div<{ $color: string }>`
  background: ${({ $color }) => $color};
  color: ${({ theme }) => theme.colors.light};
  display: flex;
  align-items: center;
  gap: 32px;
  padding: 40px;
  flex-wrap: wrap;

  img {
    width: 150px;
    height: 150px;
    object-fit: cover;
    border-radius: ${({ theme }) => theme.radii.s};
    cursor: pointer;
    transition: transform 0.15s ease, box-shadow 0.15s ease;

    &:hover {
      transform: scale(1.03);
      box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.35);
    }
  }

  .image-button {
    background: none;
    border: none;
    padding: 0;
    display: inline-block;
    position: relative;

    &:focus-visible img {
      outline: 3px solid ${({ theme }) => theme.colors.light};
      outline-offset: 2px;
    }
  }

  .play-icon {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .play-icon svg {
    width: 42px;
    height: 42px;
    filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.5));
  }

  .goal-number {
    font-size: ${({ theme }) => theme.fontSizes.s};
    opacity: 0.85;
    margin-bottom: 4px;
  }

  h1 {
    font-size: ${({ theme }) => theme.fontSizes.xxl};
  }
`;

export const BackLinkStyled = styled.div`
  padding: 20px 40px 0;
  max-width: 1100px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;

  a {
    font-size: ${({ theme }) => theme.fontSizes.s};
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }
`;

export const VideoModalOverlayStyled = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  z-index: 1000;
`;

export const VideoModalStyled = styled.div`
  position: relative;
  width: 100%;
  max-width: 900px;

  .video-wrapper {
    position: relative;
    width: 100%;
    padding-top: 56.25%; /* 16:9 */
    background: ${({ theme }) => theme.colors.dark};
    border-radius: ${({ theme }) => theme.radii.s};
    overflow: hidden;
  }

  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
  }

  .close-button {
    position: absolute;
    top: -44px;
    right: 0;
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.light};
    font-size: ${({ theme }) => theme.fontSizes.xl};
    cursor: pointer;
    line-height: 1;
    padding: 4px 8px;
  }
`;
