import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createMyOffersStyles = (theme: Theme) =>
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
      paddingBottom: theme.spacingXl,
    },
    // Main Offer Card
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: theme.spacingMd,
    },
    // Top Section: Crop Details
    cropHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingMd,
      marginBottom: theme.spacingMd,
      paddingBottom: theme.spacingMd,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    cropImage: {
      width: 60,
      height: 60,
      borderRadius: theme.radiusMd,
    },
    cropInfoCol: {
      flex: 1,
    },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd,
      marginBottom: 2,
    },
    cropMetaRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    cropTypeBadge: {
      backgroundColor: theme.bgSecondary,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: theme.radiusSm,
    },
    cropTypeText: {
      color: theme.textSecondary,
      fontFamily: theme.semiBold,
      fontSize: 10,
    },
    cropQty: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },

    // Farmer Info Row
    farmerRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
      marginBottom: theme.spacingMd,
    },
    farmerImage: {
      width: 24,
      height: 24,
      borderRadius: 12,
    },
    farmerLabel: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    farmerName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },

    // Offer History Section
    historyTitle: {
      color: theme.textSecondary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontXs,
      textTransform: "uppercase",
      letterSpacing: 0.5,
      marginBottom: theme.spacingSm,
    },
    historyList: {
      gap: theme.spacingSm,
    },
    historyItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: theme.bgSecondary,
      padding: theme.spacingSm,
      borderRadius: theme.radiusMd,
    },
    historyLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    offerNumBadge: {
      backgroundColor: theme.accentPrimary,
      width: 20,
      height: 20,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    offerNumText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: 10,
    },
    timeText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    priceText: {
      color: theme.accentPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontSm,
    },

    // Empty State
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
  });
  