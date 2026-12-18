// src/components/shared/ReportIssue.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createReportIssueStyles = (theme: Theme) =>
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
    scroll: { flex: 1 },
    scrollContent: {
      padding: theme.spacingMd,
      gap: theme.spacingMd,
      paddingBottom: theme.spacingXl,
    },

    // User card
    userCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingMd,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusLg,
      padding: theme.spacingMd,
    },
    userAvatar: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.bgSecondary,
    },
    userInfo: { flex: 1, minWidth: 0 },
    userName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    userMeta: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      marginTop: 2,
    },

    intro: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      lineHeight: 20,
    },

    // Form
    fieldGroup: {
      gap: 8,
    },
    label: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    required: {
      color: theme.danger,
    },
    optional: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontWeight: "400",
      fontSize: theme.fontXs,
    },

    // Type grid
    typeGrid: {
      gap: theme.spacingSm,
    },
    typeOption: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
      padding: theme.spacingMd,
      backgroundColor: theme.bgCard,
      borderWidth: 2,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusMd,
    },
    typeOptionActive: {
      borderColor: theme.accentPrimary,
      backgroundColor: theme.accentUltraLight,
    },
    typeLabel: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
      flex: 1,
    },
    typeDesc: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 11,
    },

    // Inputs
    input: {
      backgroundColor: theme.bgInput,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusMd,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: 12,
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },
    textarea: {
      backgroundColor: theme.bgInput,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusMd,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: 12,
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      minHeight: 120,
      textAlignVertical: "top",
    },
    charCount: {
      textAlign: "right",
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 10,
    },

    // Upload
    uploadBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      paddingVertical: 14,
      paddingHorizontal: theme.spacingMd,
      borderWidth: 2,
      borderStyle: "dashed",
      borderColor: theme.borderColor,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgSecondary,
    },
    uploadBtnText: {
      color: theme.accentPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },

    // Image grid
    imageGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacingSm,
      marginTop: theme.spacingSm,
    },
    imageCard: {
      width: 96,
      height: 96,
      borderRadius: theme.radiusMd,
      overflow: "hidden",
      backgroundColor: theme.bgSecondary,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    imagePreview: {
      width: "100%",
      height: "100%",
    },
    removeBtn: {
      position: "absolute",
      top: 4,
      right: 4,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: "rgba(0,0,0,0.65)",
      alignItems: "center",
      justifyContent: "center",
    },

    // File cards
    fileCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
      padding: theme.spacingMd,
      backgroundColor: theme.bgSecondary,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusMd,
    },
    fileName: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    fileSize: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 11,
      marginTop: 2,
    },
    removeFileBtn: { padding: 4 },

    // Submit
    submitBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      paddingVertical: 14,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
      marginTop: theme.spacingSm,
    },
    submitBtnText: {
      color: "#fff",
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
  });
  