// src/features/farmer/sell-crop/add-sell-crop.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createAddSellCropStyles = (theme: Theme) =>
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
      paddingBottom: theme.spacingXl * 2,
    },
    topArea: {
      alignItems: "center",
      marginTop: theme.spacingMd,
      marginBottom: theme.spacingLg,
    },
    
    // 👇 NAYI STYLING: Image Upload Box 👇
    imageUploadBox: {
      width: "100%",
      height: 180,
      backgroundColor: theme.bgSecondary,
      borderRadius: theme.radiusLg,
      borderWidth: 2,
      borderColor: theme.borderColor,
      borderStyle: "dashed",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: theme.spacingMd,
      overflow: "hidden",
    },
    placeholderContent: {
      alignItems: "center",
      justifyContent: "center",
    },
    uploadIconCircle: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: theme.spacingSm,
    },
    uploadText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
    },
    uploadedImage: {
      width: "100%",
      height: "100%",
    },
    editIconOverlay: {
      position: "absolute",
      bottom: 10,
      right: 10,
      backgroundColor: "rgba(0,0,0,0.6)",
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
    },

    title: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.font2Xl,
      marginBottom: theme.spacingXs,
      marginTop: theme.spacingSm,
    },
    subtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
      paddingHorizontal: theme.spacingMd,
    },
    formGroup: { marginBottom: theme.spacingLg },
    label: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
      marginBottom: theme.spacingXs,
      marginLeft: 4,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.bgInput,
      borderRadius: theme.radiusMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      paddingHorizontal: theme.spacingMd,
      height: 52,
      justifyContent: "space-between",
    },
    inputText: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
      height: "100%",
    },
    inputPlaceholder: {
      color: theme.textMuted,
    },
    footer: {
      padding: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    button: {
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.accentPrimary,
      height: 52,
      borderRadius: theme.radiusMd,
    },
    buttonPressed: { opacity: 0.8 },
    buttonText: {
      color: theme.textOnImage,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
  });
  