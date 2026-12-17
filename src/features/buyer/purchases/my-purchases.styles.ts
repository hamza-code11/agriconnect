// src/features/buyer/purchases/my-purchases.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createMyPurchasesStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
    },
    header: {
      height: 56,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: theme.spacingMd,
    },
    headerTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXl,
    },
    filterRow: {
      flexDirection: "row",
      gap: 6,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
    },
    filterTab: {
      flex: 1,
      paddingVertical: 8,
      borderRadius: theme.radiusFull,
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.bgCard,
    },
    filterTabActive: {
      borderColor: theme.accentPrimary,
      backgroundColor: theme.accentPrimary,
    },
    filterTabText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: 11,
    },
    filterTabTextActive: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
    },
    listContent: {
      padding: theme.spacingMd,
      gap: theme.spacingMd,
      paddingBottom: theme.spacingXl,
    },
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
      alignItems: "center",
      gap: theme.spacingSm,
    },
    cropImage: {
      width: 54,
      height: 54,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgSecondary,
    },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    cropType: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      marginTop: 2,
    },
    detailsRow: {
      flexDirection: "row",
      gap: theme.spacingMd,
      flexWrap: "wrap",
    },
    detailItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    detailText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    messageText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      fontStyle: "italic",
    },
    cardFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: theme.spacingXs,
      paddingTop: theme.spacingSm,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    dateText: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 10,
    },
    emptyContainer: {
      alignItems: "center",
      justifyContent: "center",
      marginTop: 60,
      gap: theme.spacingMd,
      paddingHorizontal: theme.spacingLg,
    },
    emptyText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
      textAlign: "center",
      lineHeight: 22,
    },

    farmerRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
      paddingTop: theme.spacingSm,
      paddingBottom: theme.spacingSm,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    farmerAvatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: theme.bgSecondary,
    },
    farmerLabel: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 10,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    farmerName: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
      marginTop: 1,
    },
  });

  