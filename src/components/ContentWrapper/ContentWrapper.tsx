// Fil: /src/components/ContentWrapper/ContentWrapper.tsx
import type { ReactNode } from "react";
import { ContentWrapperStyled } from "./ContentWrapper.styled";

type ContentWrapperProps = {
  title?: string;
  description?: string;
  showTitle?: boolean;
  children?: ReactNode;
};

export const ContentWrapper = ({
  title,
  description,
  showTitle = true,
  children,
}: ContentWrapperProps) => {
  return (
    <ContentWrapperStyled>
      {showTitle && title && <h2>{title}</h2>}
      {description && <p>{description}</p>}
      {children}
    </ContentWrapperStyled>
  );
};
