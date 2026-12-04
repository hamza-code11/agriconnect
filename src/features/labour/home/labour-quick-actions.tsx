import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

const ACTIONS = [
  { id: "1", label: "My Offers", icon: "document-text", route: "/(labour)/my-offers" },
  { id: "2", label: "Set Availability", icon: "time", route: "/(labour)/set-availability" },
  { id: "3", label: "My Profile", icon: "person", route: "/(labour)/(tabs)/profile" },
] as const;

export default function LabourQuickActions() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.wrapper}>
      {/* Heading */}
      <Text style={styles.heading}>Quick Actions</Text>

      {/* Cards Container */}
      <View style={styles.container}>
        {ACTIONS.map((action) => (
          <Pressable
            key={action.id}
            style={({ pressed }) => [
              styles.actionItem,
              pressed && { opacity: 0.8 },
            ]}
            onPress={() => router.push(action.route as never)}
          >
            <View style={styles.iconWrapper}>
              <Ionicons
                name={action.icon as any}
                size={24}
                color={theme.accentPrimaryDark} // Dark Green Icon
              />
            </View>
            <Text style={styles.label}>{action.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    wrapper: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: theme.spacingMd,
    },
    heading: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg, // Thoda bara text heading ke liye
      marginBottom: theme.spacingSm,
      marginLeft: 4,
    },
    container: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: theme.spacingSm, // Cards ke darmiyan space
    },
    actionItem: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.bgSecondary, // Halka green background (screenshot jaisa)
      borderRadius: theme.radiusLg,
      paddingVertical: theme.spacingMd,
      paddingHorizontal: theme.spacingXs,
      borderWidth: 1,
      borderColor: theme.borderLight,
    },
    iconWrapper: {
      marginBottom: theme.spacingSm,
    },
    label: {
      color: theme.textPrimary, // Dark text
      fontFamily: theme.bold, // Bold text
      fontSize: theme.fontXs,
      textAlign: "center",
    },
  });

  