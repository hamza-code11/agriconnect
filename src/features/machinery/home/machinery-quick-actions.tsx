import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

const ACTIONS = [
  { 
    id: "1", 
    label: "My Machines", 
    icon: "construct", 
    route: "/(machinery)/(tabs)/machinery" 
  },
  // 👇 Bookings ki jagah Book (Booked tab)
  { 
    id: "2", 
    label: "Book", 
    icon: "calendar", 
    route: "/(machinery)/(tabs)/machinery?tab=booked" 
  },
  // 👇 Earnings ki jagah Add Machinery
  { 
    id: "3", 
    label: "Add Machinery", 
    icon: "add-circle", 
    route: "/(machinery)/add-machinery" 
  },
] as const;

export default function MachineryQuickActions() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Quick Actions</Text>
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
                color={theme.accentPrimaryDark}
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
      fontSize: theme.fontLg,
      marginBottom: theme.spacingSm,
      marginLeft: 4,
    },
    container: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: theme.spacingSm,
    },
    actionItem: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.bgSecondary,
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
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
      textAlign: "center",
    },
  });
  