// Fil: /src/components/PageBanner/PageBanner.tsx
import type { ReactNode } from "react";
import { PageBannerStyled } from "./PageBanner.styled";

type PageBannerProps = {
  children: ReactNode;
};

export const PageBanner = ({ children }: PageBannerProps) => {
  return (
    <PageBannerStyled>
      <h1>{children}</h1>
    </PageBannerStyled>
  );
};
