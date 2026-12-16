import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useMachineries } from "@/hooks/useMachineries";

export default function MachineryStats() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  // Fetch all machineries (bina status filter ke)
  const { machineries, isLoading } = useMachineries();

  // Calculate Counts from real data
  const totalCount = machineries.length;
  const availableCount = machineries.filter((m: any) => m.status === "available").length;
  const bookedCount = machineries.filter((m: any) => m.status === "booked").length;

  if (isLoading) {
    return (
      <View style={[styles.container, { alignItems: "center", paddingVertical: 40 }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Machinery Dashboard</Text>
      
      {/* Main Premium Card */}
      <View style={styles.mainCard}>
        
        {/* Top Section: Total Count */}
        <View style={styles.topSection}>
          <View style={styles.totalInfo}>
            <Text style={styles.totalLabel}>Total Machinery</Text>
            <Text style={styles.totalCount}>{totalCount}</Text>
          </View>
          <View style={styles.totalIconBox}>
            <Ionicons name="construct" size={32} color={theme.accentPrimary} />
          </View>
        </View>

        <View style={styles.divider} />

        {/* Bottom Section: Available & Booked */}
        <View style={styles.bottomSection}>
          
          {/* Available */}
          <Pressable
            style={styles.statItem}
            onPress={() =>
              router.push("/(machinery)/(tabs)/machinery?tab=available" as never)
            }
          >
            <View style={[styles.iconBox, { backgroundColor: theme.successLight }]}>
              <Ionicons name="checkmark-done" size={20} color={theme.success} />
            </View>
            <View>
              <Text style={styles.statCount}>{availableCount}</Text>
              <Text style={styles.statLabel}>Available</Text>
            </View>
          </Pressable>

          <View style={styles.verticalDivider} />

          {/* Booked */}
          <Pressable
            style={styles.statItem}
            onPress={() =>
              router.push("/(machinery)/(tabs)/machinery?tab=booked" as never)
            }
          >
            <View style={[styles.iconBox, { backgroundColor: theme.warningLight }]}>
              <Ionicons name="time" size={20} color={theme.warning} />
            </View>
            <View>
              <Text style={styles.statCount}>{bookedCount}</Text>
              <Text style={styles.statLabel}>Booked</Text>
            </View>
          </Pressable>
        </View>

      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: theme.spacingLg,
      paddingTop: theme.spacingSm,
    },
    heading: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
      marginBottom: theme.spacingSm,
      marginLeft: 4,
    },
    mainCard: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusXl,
      padding: theme.spacingLg,
      borderWidth: 1,
      borderColor: theme.borderLight,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
      elevation: 6,
    },
    topSection: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    totalInfo: {
      flex: 1,
    },
    totalLabel: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
      marginBottom: 4,
    },
    totalCount: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: 42,
      lineHeight: 48,
    },
    totalIconBox: {
      width: 64,
      height: 64,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
    },
    divider: {
      height: 1,
      backgroundColor: theme.borderLight,
      marginVertical: theme.spacingLg,
    },
    bottomSection: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    statItem: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingMd,
    },
    iconBox: {
      width: 44,
      height: 44,
      borderRadius: theme.radiusMd,
      alignItems: "center",
      justifyContent: "center",
    },
    statCount: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXl,
      lineHeight: 24,
    },
    statLabel: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    verticalDivider: {
      width: 1,
      height: 40,
      backgroundColor: theme.borderLight,
      marginHorizontal: theme.spacingSm,
    },
  });
  