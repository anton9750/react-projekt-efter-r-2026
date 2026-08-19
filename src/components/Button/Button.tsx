// Fil: /src/components/Button/Button.tsx

import styles from "./Button.module.css";

type ButtonProps = {
  textValue: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export const Button = ({ textValue, onClick, type = "button" }: ButtonProps) => {
  return (
    <button className={styles.button} type={type} onClick={onClick}>
      {textValue}
    </button>
  );
};
