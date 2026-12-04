import { useMemo } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

export default function LabourHero() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <View style={styles.profileImageWrapper}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=11" }}
          style={styles.profileImage}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.greeting}>Hello,</Text>
        <Text style={styles.name}>Hamza</Text>
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingMd,
      paddingBottom: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
      gap: theme.spacingMd,
    },
    profileImageWrapper: {
      width: 68, 
      height: 68,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: theme.accentPrimary,
      overflow: "hidden",
    },
    profileImage: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
    },
    textContainer: {
      flex: 1,
      justifyContent: "center",
    },
    greeting: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
      marginBottom: 0,
      lineHeight: 18,
    },
    name: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.font2Xl,
      lineHeight: 28, 
    },
  });