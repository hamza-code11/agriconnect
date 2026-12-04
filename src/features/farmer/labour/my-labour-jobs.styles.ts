import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createMyLabourJobsStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
    },
    header: {
      height: 52,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacingMd,
    },
    headerSide: {
      width: 40,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
    },
    headerTitle: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXl,
      textAlign: "center",
    },
    list: {
      padding: theme.spacingMd,
      gap: theme.spacingMd,
    },
    // --- Card Styles ---
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: theme.spacingMd,
      gap: theme.spacingSm,
    },
    cardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    workType: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd + 1,
      flex: 1,
    },
    statusBadge: {
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 4,
      borderRadius: theme.radiusFull,
    },
    badgeOpen: {
      backgroundColor: theme.successLight,
    },
    badgeClosed: {
      backgroundColor: theme.dangerLight,
    },
    statusText: {
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
    textOpen: {
      color: theme.success,
    },
    textClosed: {
      color: theme.danger,
    },
    // --- Body ---
    cardBody: {
      gap: theme.spacingXs,
      marginTop: theme.spacingXs,
    },
    infoRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    infoText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
    },
    // --- Footer ---
    cardFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: theme.spacingSm,
      paddingTop: theme.spacingSm,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    postedOn: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    priceTag: {
      backgroundColor: theme.accentUltraLight,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 4,
      borderRadius: theme.radiusSm,
    },
    priceText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    // --- Empty State ---
    empty: {
      alignItems: "center",
      paddingVertical: theme.spacingXl * 2,
      gap: theme.spacingSm,
    },
    emptyIcon: {
      width: 64,
      height: 64,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: theme.spacingXs,
    },
    emptyTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    emptyText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
    },
    // --- Footer Button ---
    footer: {
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
    },
    button: {
      height: 52,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacingSm,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
    },
    buttonPressed: {
      opacity: 0.7,
    },
    buttonText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontMd + 1,
    },
  });
  