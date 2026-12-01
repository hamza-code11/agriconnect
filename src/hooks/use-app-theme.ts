
import { useColorScheme } from "react-native";

import { darkTheme, lightTheme } from "@/constants/theme";

export function useAppTheme() {
  const colorScheme = useColorScheme();

  return colorScheme === "dark" ? darkTheme : lightTheme;
}
