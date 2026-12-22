// src/features/farmer/ai-scan/ai-result.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createAiResultStyles = (theme: Theme) =>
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
    content: { padding: theme.spacingMd, gap: theme.spacingMd, paddingBottom: theme.spacingXl },
    imageContainer: {
      width: "100%",
      aspectRatio: 1,
      borderRadius: theme.radiusLg,
      overflow: "hidden",
      backgroundColor: theme.bgSecondary,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    image: { width: "100%", height: "100%" },

    statusBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      alignSelf: "flex-start",
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: theme.radiusFull,
    },
    healthyBadge: { backgroundColor: theme.successLight },
    diseaseBadge: { backgroundColor: theme.dangerLight },
    statusText: { fontFamily: theme.bold, fontSize: theme.fontSm, textTransform: "uppercase" },

    card: {
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusLg,
      padding: theme.spacingMd,
      gap: 8,
    },
    label: {
      color: theme.textMuted,
      fontFamily: theme.semiBold,
      fontSize: 10,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    diseaseName: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      marginBottom: theme.spacingSm,
    },
    row: { flexDirection: "row", gap: theme.spacingMd, marginTop: theme.spacingSm },
    value: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    progressTrack: {
      height: 8,
      borderRadius: 4,
      backgroundColor: theme.bgSecondary,
      overflow: "hidden",
      marginTop: 6,
    },
    progressFill: { height: "100%", borderRadius: 4 },

    sectionTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      marginBottom: 4,
    },
    text: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      lineHeight: 20,
    },
    bulletRow: { flexDirection: "row", gap: 8, marginBottom: 4 },
    bullet: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    bulletText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      lineHeight: 20,
      flex: 1,
    },

    primaryBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      paddingVertical: 14,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
    },
    primaryBtnText: {
      color: "#fff",
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    langToggleText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
    },
  });
