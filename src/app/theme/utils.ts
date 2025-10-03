// theme/utils.ts
import { blue, green, purple, teal } from "./colors";

export type PrimaryPreset = "blue" | "green" | "purple" | "teal";

export const getPrimary = (preset: PrimaryPreset) => {
  switch (preset) {
    case "blue":
      return blue;
    case "green":
      return green;
    case "purple":
      return purple;
    case "teal":
      return teal;
    default:
      // Keep a safe fallback
      return blue;
  }
};
