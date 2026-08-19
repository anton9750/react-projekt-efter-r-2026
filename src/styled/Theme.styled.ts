// Fil: /src/styled/Theme.styled.ts
// Samler farver, fonte og størrelser ét centralt sted, så vi slipper for
// at gentage de samme værdier i alle vores styled-components.

export const theme = {
  colors: {
    primary: "#0089D0",
    dark: "#1B1B1B",
    darkBlue: "#003B5C",
    text: "#333333",
    textLight: "#6b6b6b",
    light: "#ffffff",
    border: "#e5e5e5",
    background: "#f4f4f4",
  },

  // Officielle farver for hvert af FN's 17 verdensmål
  goalColors: {
    1: "#E5243B",
    2: "#DDA63A",
    3: "#4C9F38",
    4: "#C5192D",
    5: "#FF3A21",
    6: "#26BDE2",
    7: "#FCC30B",
    8: "#A21942",
    9: "#FD6925",
    10: "#DD1367",
    11: "#FD9D24",
    12: "#BF8B2E",
    13: "#3F7E44",
    14: "#0A97D9",
    15: "#56C02B",
    16: "#00689D",
    17: "#19486A",
  },

  fonts: {
    primary: "'Segoe UI', Arial, sans-serif",
  },

  fontSizes: {
    xs: "0.8rem",
    s: "0.9rem",
    m: "1rem",
    l: "1.2rem",
    xl: "1.6rem",
    xxl: "2rem",
  },

  radii: {
    s: "2px",
  },
};

export type ThemeType = typeof theme;
