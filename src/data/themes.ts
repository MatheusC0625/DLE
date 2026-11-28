import type { Theme, ThemeId } from "../types";
import { fmaTheme } from "./fma";
import { genshinTheme } from "./genshin";

export const themes: Record<ThemeId, Theme> = {
  fma: fmaTheme,
  genshin: genshinTheme,
};

export const themeList: Theme[] = Object.values(themes);
