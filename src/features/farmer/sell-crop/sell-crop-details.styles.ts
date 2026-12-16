// src/features/farmer/sell-crop/sell-crop-details.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createSellCropDetailsStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.bgPrimary },
    header: {
      height: 52,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacingMd,
    },
    headerSide: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
    headerTitle: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXl,
      textAlign: "center",
    },
    scrollContent: {
      padding: theme.spacingMd,
      gap: theme.spacingMd,
      paddingBottom: theme.spacingXl * 2,
    },
    summaryCard: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: theme.spacingMd,
    },
    
    // 👇 NEW STYLES FOR IMAGE 👇
    imageContainer: {
      width: "100%",
      height: 180,
      borderRadius: theme.radiusMd,
      overflow: "hidden",
      backgroundColor: theme.bgSecondary,
      marginBottom: theme.spacingMd,
    },
    cropImage: {
      width: "100%",
      height: "100%",
    },

    statusBadge: {
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: theme.radiusSm,
    },
    badgeOpen: { backgroundColor: theme.successLight },
    badgeClosed: { backgroundColor: theme.dangerLight },
    statusText: {
      fontFamily: theme.semiBold,
      fontSize: theme.fontXs,
    },
    textOpen: { color: theme.success },
    textClosed: { color: theme.danger },
    summaryRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
      marginTop: theme.spacingSm,
    },
    summaryText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
    },
    offersHeader: {
      marginTop: theme.spacingSm,
      marginBottom: theme.spacingXs,
    },
    sectionTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    emptyOffers: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusMd,
      padding: theme.spacingXl,
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderStyle: "dashed",
    },
    emptyText: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },
    offerCard: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: theme.spacingMd,
      gap: theme.spacingMd,
    },
    offerHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    avatar: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: theme.bgSecondary,
    },
    buyerDetails: { flex: 1 },
    buyerName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    phoneText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      marginTop: 2,
    },
    priceText: {
      color: theme.accentPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontLg,
    },
    btnRow: { flexDirection: "row", gap: theme.spacingSm },
    msgBtn: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      height: 44,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgSecondary,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    msgBtnText: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    acceptBtn: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      height: 44,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
    },
    acceptBtnText: {
      color: theme.textOnImage,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    badgeSold: {
      backgroundColor: theme.warningLight,
    },
    textSold: {
      color: theme.warning,
    },
  });