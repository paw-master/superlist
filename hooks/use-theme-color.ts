/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { ColorTheme, ColorThemeDark, ColorThemeLight } from "@/constants/color";
import { useColorScheme } from "@/hooks/use-color-scheme";

export const useColorTheme = (props: {
  theme: "light" | "dark";
}): ColorTheme => {
  const defaultTheme = useColorScheme() ?? "light";

  const theme = props.theme ?? defaultTheme;
  return theme === "dark" ? ColorThemeDark : ColorThemeLight;
};
