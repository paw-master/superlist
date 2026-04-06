/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { ColorTheme, ColorThemeDark, ColorThemeLight } from "@/constants/color";
import { useColorScheme } from "react-native";

export const useColorTheme = (props?: {
  theme?: "light" | "dark";
}): ColorTheme => {
  const system = useColorScheme() ?? "light";
  const resolved = props?.theme ?? system;
  return resolved === "dark" ? ColorThemeDark : ColorThemeLight;
};
