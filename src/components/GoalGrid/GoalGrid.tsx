// Fil: /src/components/GoalGrid/GoalGrid.tsx
import type { ReactNode } from "react";
import type { Goal } from "../../data/goals";
import { GoalCard } from "../GoalCard/GoalCard";
import { GoalGridStyled } from "./GoalGrid.styled";

type GoalGridProps = {
  goals: Goal[];
  children?: ReactNode;
};

// children bruges her til at indsætte et ekstra element (verdensmåls-hjulet)
// som sidste celle i gridet, uden at GoalGrid behøver at vide noget om det.
export const GoalGrid = ({ goals, children }: GoalGridProps) => {
  if (goals.length === 0) {
    return <p>Der er ingen verdensmål at vise</p>;
  }

  return (
    <GoalGridStyled>
      {goals.map(({ id, title, image }) => (
        <GoalCard key={id} id={id} title={title} image={image} />
      ))}
      {children}
    </GoalGridStyled>
  );
};