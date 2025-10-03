import { TypographyVariantsOptions } from "@mui/material";
import { poppins, dmSans, inter } from "../font";

export const createTypography = (): TypographyVariantsOptions => {
  return {
    fontFamily: dmSans.style.fontFamily, // default body font

    body1: {
      fontSize: "1rem",
      fontWeight: 400,
      lineHeight: 1.65,
      letterSpacing: "0.2px",
      fontFamily: dmSans.style.fontFamily,
    },
    body2: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: 1.6,
      letterSpacing: "0.2px",
      fontFamily: dmSans.style.fontFamily,
    },
    button: {
      fontFamily: inter.style.fontFamily, // clean UI text
      fontWeight: 600,
      textTransform: "none",
      letterSpacing: "0.5px",
    },
    caption: {
      fontSize: "0.75rem",
      fontWeight: 500,
      lineHeight: 1.7,
      letterSpacing: "0.3px",
      fontFamily: dmSans.style.fontFamily,
    },
    subtitle1: {
      fontSize: "1rem",
      fontWeight: 500,
      lineHeight: 1.6,
      fontFamily: dmSans.style.fontFamily,
    },
    subtitle2: {
      fontSize: "0.875rem",
      fontWeight: 500,
      lineHeight: 1.6,
      fontFamily: dmSans.style.fontFamily,
    },
    overline: {
      fontSize: "0.75rem",
      fontWeight: 700,
      letterSpacing: "1px",
      lineHeight: 2.6,
      textTransform: "uppercase",
      fontFamily: inter.style.fontFamily,
    },
    h1: {
      fontFamily: poppins.style.fontFamily, // friendly & modern
      fontWeight: 700,
      fontSize: "3.25rem", // slightly smaller for responsiveness
      lineHeight: 1.2,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily: poppins.style.fontFamily,
      fontWeight: 700,
      fontSize: "2.75rem",
      lineHeight: 1.25,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontFamily: poppins.style.fontFamily,
      fontWeight: 600,
      fontSize: "2rem",
      lineHeight: 1.3,
    },
    h4: {
      fontFamily: poppins.style.fontFamily,
      fontWeight: 600,
      fontSize: "1.75rem",
      lineHeight: 1.35,
    },
    h5: {
      fontFamily: poppins.style.fontFamily,
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: 1.4,
    },
    h6: {
      fontFamily: poppins.style.fontFamily,
      fontWeight: 600,
      fontSize: "1.25rem",
      lineHeight: 1.5,
    },
  };
};
