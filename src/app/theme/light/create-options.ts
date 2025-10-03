import { PrimaryPreset } from "../utils";
import { createComponents } from "./create-components";
import { createPalette } from "./create-palette";
import { createShadows } from "./create-shadows";

export const createOptions = ({
  colorPreset,
  contrast,
}: {
  colorPreset: PrimaryPreset;
  contrast: string;
}) => {
  const palette = createPalette({ colorPreset, contrast });
  const components = createComponents();
  const shadows = createShadows();

  return {
    components,
    palette,
    shadows,
  };
};
