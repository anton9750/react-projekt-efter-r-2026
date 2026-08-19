// Fil: /src/components/GoalCard/GoalCard.tsx
import { GoalCardStyled } from "./GoalCard.styled";

type GoalCardProps = {
  id: number;
  title: string;
  image: string;
};

// Hvert GoalCard er nu et Link, så et klik navigerer til /goal/:goal_id
export const GoalCard = ({ id, title, image }: GoalCardProps) => {
  return (
    <GoalCardStyled to={`/goal/${id}`}>
      <img src={image} alt={`Verdensmål ${id}: ${title}`} />
    </GoalCardStyled>
  );
};
