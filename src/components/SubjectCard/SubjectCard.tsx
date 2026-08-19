// Fil: /src/components/SubjectCard/SubjectCard.tsx
import { SubjectCardStyled } from "./SubjectCard.styled";

type SubjectCardProps = {
  title: string;
  color: string;
};

export const SubjectCard = ({ title, color }: SubjectCardProps) => {
  return (
    <SubjectCardStyled $color={color}>
      <span>{title.toUpperCase()}</span>
    </SubjectCardStyled>
  );
};
