// Fil: /src/components/SubjectGrid/SubjectGrid.tsx
import type { Subject } from "../../data/subjects";
import { SubjectCard } from "../SubjectCard/SubjectCard";
import { SubjectGridStyled } from "./SubjectGrid.styled";

type SubjectGridProps = {
  subjects: Subject[];
};

export const SubjectGrid = ({ subjects }: SubjectGridProps) => {
  return (
    <SubjectGridStyled>
      {subjects.map(({ id, title, color }) => (
        <SubjectCard key={id} title={title} color={color} />
      ))}
    </SubjectGridStyled>
  );
};
