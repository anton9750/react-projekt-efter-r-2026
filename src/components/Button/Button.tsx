// Fil: /src/components/Button/Button.tsx
import { ButtonStyled } from "./Button.styled";

type ButtonProps = {
  textValue: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export const Button = ({ textValue, onClick, type = "button" }: ButtonProps) => {
  return (
    <ButtonStyled type={type} onClick={onClick}>
      {textValue}
    </ButtonStyled>
  );
};
