// Fil: /src/styled/styled.d.ts
// Fortæller TypeScript hvordan vores tema ser ud, så vi får autocomplete
// når vi bruger props.theme i vores styled-components.

import "styled-components";
import type { ThemeType } from "./Theme.styled";

declare module "styled-components" {
  export interface DefaultTheme extends ThemeType {}
}
