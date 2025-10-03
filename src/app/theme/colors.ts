// theme/colors.ts
import { alpha } from "@mui/material/styles";

export type Color = {
  lightest: string;
  light: string;
  main: string;
  dark: string;
  darkest: string;
  contrastText: string;
};

export type ColorWithAlphas = Color & {
  alpha4: string;
  alpha8: string;
  alpha12: string;
  alpha30: string;
  alpha50: string;
};

const withAlphas = (color: Color): ColorWithAlphas => {
  return {
    ...color,
    alpha4: alpha(color.main, 0.04),
    alpha8: alpha(color.main, 0.08),
    alpha12: alpha(color.main, 0.12),
    alpha30: alpha(color.main, 0.3),
    alpha50: alpha(color.main, 0.5),
  };
};

// --- Brand palettes (fresh, clean, trustworthy) ---

// Water-fresh blue (primary default)
export const blue = withAlphas({
  lightest: "#F0F9FF", // subtle backgrounds
  light: "#E0F2FE",
  main: "#2BAAE1", // brand blue
  dark: "#1C7FB1",
  darkest: "#0F4B68",
  contrastText: "#FFFFFF",
});

// Modern aqua/teal (alt primary)
export const teal = withAlphas({
  lightest: "#F0FDFA",
  light: "#CCFBF1",
  main: "#26B6A0",
  dark: "#1A8674",
  darkest: "#0D4D44",
  contrastText: "#FFFFFF",
});

// Eco accent green
export const green = withAlphas({
  lightest: "#F0FDF4",
  light: "#DCFCE7",
  main: "#22C55E",
  dark: "#15803D",
  darkest: "#0B3D23",
  contrastText: "#FFFFFF",
});

// Clean accent purple (kept because your UI exposes “purple” as a preset)
export const purple = withAlphas({
  lightest: "#F5F3FF",
  light: "#EDE9FE",
  main: "#7C3AED",
  dark: "#5B21B6",
  darkest: "#3C1370",
  contrastText: "#FFFFFF",
});

// --- Neutral / greys (used across light/dark)
export const neutral: Record<number, string> = {
  50: "#F9FAFB",
  100: "#F3F4F6",
  200: "#E5E7EB",
  300: "#D1D5DB",
  400: "#9CA3AF",
  500: "#6B7280",
  600: "#4B5563",
  700: "#374151",
  800: "#1F2937",
  900: "#111827",
};

// --- Semantic colors (with alphas to match your theme typing) ---
export const error = withAlphas({
  lightest: "#FEE2E2",
  light: "#FCA5A5",
  main: "#EF4444",
  dark: "#B91C1C",
  darkest: "#7F1D1D",
  contrastText: "#FFFFFF",
});

export const warning = withAlphas({
  lightest: "#FEF3C7",
  light: "#FCD34D",
  main: "#F59E0B",
  dark: "#B45309",
  darkest: "#78350F",
  contrastText: "#111827",
});

export const info = withAlphas({
  lightest: "#DBEAFE",
  light: "#93C5FD",
  main: "#3B82F6",
  dark: "#1D4ED8",
  darkest: "#1E3A8A",
  contrastText: "#FFFFFF",
});

export const success = withAlphas({
  lightest: "#DCFCE7",
  light: "#86EFAC",
  main: "#22C55E",
  dark: "#15803D",
  darkest: "#14532D",
  contrastText: "#FFFFFF",
});
