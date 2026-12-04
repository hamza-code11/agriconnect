import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type Props = {
  totalCount?: number;
  availableCount?: number;
  bookedCount?: number;
};

export default function MachineryStats({
  totalCount = 12,
  availableCount = 8,
  bookedCount = 4,
}: Props) {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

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

          {/* Divider Line (Vertical) */}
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
    // Main Card (Pro Level)
    mainCard: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusXl, // Bara radius
      padding: theme.spacingLg,
      borderWidth: 1,
      borderColor: theme.borderLight,
      // Premium Shadow
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
      elevation: 6,
    },
    // Top Section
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
      fontSize: 42, // Bara bold number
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
    // Divider
    divider: {
      height: 1,
      backgroundColor: theme.borderLight,
      marginVertical: theme.spacingLg,
    },
    // Bottom Section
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