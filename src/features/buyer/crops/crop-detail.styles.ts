// src/features/buyer/crops/crop-detail.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createCropDetailStyles = (theme: Theme) =>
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
      paddingBottom: theme.spacingMd,
    },
    imageContainer: {
      width: "100%",
      height: 200,
      borderRadius: theme.radiusLg,
      overflow: "hidden",
      backgroundColor: theme.bgSecondary,
    },
    cropImage: { width: "100%", height: "100%" },
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: theme.spacingMd,
    },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    cropType: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      marginTop: 2,
    },
    price: {
      color: theme.accentPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontXl,
    },
    divider: {
      height: 1,
      backgroundColor: theme.borderLight,
      marginVertical: theme.spacingMd,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
      marginBottom: theme.spacingSm,
    },
    rowText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
      flex: 1,
    },
    sectionTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      marginBottom: theme.spacingSm,
    },
    farmerRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    farmerAvatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.bgSecondary,
    },
    farmerName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    farmerPhone: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      marginTop: 2,
    },
    contactBtn: {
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
    contactBtnText: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },


    bottomBar: {
      flexDirection: "row",
      gap: theme.spacingSm,
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingSm,
      backgroundColor: theme.bgPrimary,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    actionBtn: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      height: 48,
      borderRadius: theme.radiusMd,
    },
    offerBtn: {
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.accentPrimary,
    },
    applyBtn: {
      backgroundColor: theme.accentPrimary,
    },
    actionBtnText: {
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
  });
