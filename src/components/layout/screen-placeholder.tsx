import { useMemo } from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = { title: string };

export default function ScreenPlaceholder({ title }: Props) {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>Coming soon</Text>
    </SafeAreaView>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.bgPrimary,
      gap: theme.spacingXs,
    },
    title: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.font2Xl,
    },
    subtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
    },
  });
