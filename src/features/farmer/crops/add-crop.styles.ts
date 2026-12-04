import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createAddCropStyles = (theme: Theme) =>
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
    scrollContent: {
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingMd,
      paddingBottom: theme.spacingXl * 2,
      gap: theme.spacingMd,
    },
    // --- Upload Section ---
    uploadBox: {
      height: 140,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: theme.borderColor,
      backgroundColor: theme.bgSecondary,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: theme.spacingSm,
    },
    uploadIconContainer: {
      marginBottom: theme.spacingSm,
    },
    uploadText: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm + 1,
    },
    uploadSubText: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontXs + 1,
      marginTop: 2,
    },
    // --- Form Fields ---
    formGroup: {
      gap: theme.spacingXs + 2,
    },
    label: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm + 1,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      height: 50,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgInput,
      paddingHorizontal: theme.spacingMd,
    },
    inputText: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
    },
    inputPlaceholder: {
      color: theme.textMuted,
    },
    // --- Row for Area & Unit ---
    row: {
      flexDirection: "row",
      gap: theme.spacingSm,
    },
    areaInput: {
      flex: 1,
    },
    unitDropdown: {
      width: 110,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      height: 50,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgInput,
      paddingHorizontal: theme.spacingMd,
    },
    unitText: {
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
    },
    // --- Footer Button ---
    footer: {
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    button: {
      height: 52,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
    },
    buttonPressed: {
      opacity: 0.7,
    },
    buttonText: {
      color: theme.textOnImage, // using theme's white color
      fontFamily: theme.bold,
      fontSize: theme.fontMd + 1,
    },
  });
  