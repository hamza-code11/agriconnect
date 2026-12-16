import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createLabourDetailsStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
    },
    loadingCenter: {
      justifyContent: "center",
      alignItems: "center",
    },

    /* Not Found */
    notFoundContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    notFoundText: {
      fontSize: 18,
      fontFamily: theme.bold,
    },
    notFoundBtn: {
      marginTop: 20,
    },
    notFoundBtnText: {
      color: theme.accentPrimary,
    },

    /* Header */
    header: {
      height: 52,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacingMd,
    },
    headerSide: {
      width: 50,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
    },
    headerActions: {
      width: 50,
      height: 40,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
    },
    headerTitle: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXl,
      textAlign: "center",
    },

    /* Scroll */
    scrollContent: {
      padding: theme.spacingMd,
      paddingBottom: theme.spacingXl,
    },

    /* Summary Card */
    summaryCard: {
      backgroundColor: theme.bgCard,
      padding: theme.spacingMd,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      marginBottom: theme.spacingLg,
    },
    summaryHeaderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: theme.spacingSm,
    },
    summaryTitle: {
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
      color: theme.textPrimary,
      flex: 1,
      marginRight: 8,
    },
    summaryDescription: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      marginBottom: theme.spacingSm,
      lineHeight: 20,
    },
    summaryRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
      marginTop: theme.spacingSm,
    },
    summaryText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm + 1,
    },
    summaryTextBold: {
      fontFamily: theme.bold,
    },

    /* Status Badge */
    statusBadge: {
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 4,
      borderRadius: theme.radiusFull,
      alignItems: "center",
      justifyContent: "center",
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
      textTransform: "capitalize",
    },
    textOpen: {
      color: theme.success,
    },
    textClosed: {
      color: theme.danger,
    },

    /* Toggle Row */
    toggleRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: theme.spacingMd,
      paddingTop: theme.spacingMd,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    toggleInfo: {
      flex: 1,
      paddingRight: 8,
    },
    toggleTitle: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm + 1,
    },
    toggleSubtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      marginTop: 2,
    },

    /* Applications Header */
    offersHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: theme.spacingMd,
    },
    sectionTitle: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontLg,
    },

    /* Empty / Loading */
    loadingApps: {
      alignItems: "center",
      paddingVertical: 30,
    },
    emptyOffers: {
      alignItems: "center",
      paddingVertical: theme.spacingXl,
    },
    emptyTitle: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      marginTop: 8,
    },
    emptySubtitle: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 12,
      marginTop: 4,
    },

    /* Application Card */
    applicationCard: {
      backgroundColor: theme.bgCard,
      padding: theme.spacingMd,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      marginBottom: theme.spacingMd,
      gap: theme.spacingMd,
    },
    applicationHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    applicationAvatar: {
      width: 44,
      height: 44,
      borderRadius: 22,
    },
    applicationInfo: {
      flex: 1,
    },
    applicationName: {
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      color: theme.textPrimary,
    },
    applicationPhone: {
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      color: theme.textSecondary,
    },

    /* Type Badge */
    typeBadge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: theme.radiusFull,
    },
    typeBadgeOffer: {
      backgroundColor: theme.warning + "20",
    },
    typeBadgeApply: {
      backgroundColor: theme.accentUltraLight,
    },
    typeBadgeText: {
      fontSize: 10,
      fontFamily: theme.bold,
      textTransform: "uppercase",
    },
    typeTextOffer: {
      color: theme.warning,
    },
    typeTextApply: {
      color: theme.accentPrimary,
    },

    /* Offer Box */
    offerBox: {
      backgroundColor: theme.warningLight,
      padding: theme.spacingSm,
      borderRadius: theme.radiusMd,
      alignItems: "center",
    },
    offerBoxLabel: {
      color: theme.textSecondary,
      fontSize: 11,
    },
    offerBoxValue: {
      color: theme.warning,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },

    /* Applied Time */
    appliedTime: {
      color: theme.textMuted,
      fontSize: 11,
    },

    /* Action Buttons */
    actionRow: {
      flexDirection: "row",
      gap: 8,
    },
    rejectBtn: {
      flex: 1,
      paddingVertical: 10,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgSecondary,
      alignItems: "center",
    },
    rejectBtnText: {
      color: theme.danger,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    acceptBtn: {
      flex: 1,
      paddingVertical: 10,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
      alignItems: "center",
    },
    acceptBtnText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },

    /* Final Status */
    finalStatus: {
      padding: theme.spacingSm,
      borderRadius: theme.radiusMd,
      alignItems: "center",
    },
    finalStatusAccepted: {
      backgroundColor: theme.successLight,
    },
    finalStatusRejected: {
      backgroundColor: theme.dangerLight,
    },
    finalStatusText: {
      fontFamily: theme.bold,
      textTransform: "uppercase",
      fontSize: theme.fontXs,
    },
    finalStatusTextAccepted: {
      color: theme.success,
    },
    finalStatusTextRejected: {
      color: theme.danger,
    },
  });

  