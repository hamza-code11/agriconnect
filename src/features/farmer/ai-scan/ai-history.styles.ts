// src/features/farmer/ai-scan/ai-history.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createAiHistoryStyles = (theme: Theme) =>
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
    list: { padding: theme.spacingMd, gap: theme.spacingMd },
    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingMd,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusLg,
      padding: theme.spacingSm,
    },
    thumb: {
      width: 60,
      height: 60,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgSecondary,
    },
    info: { flex: 1, minWidth: 0 },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    diseaseName: {
      color: theme.accentPrimary,
      fontFamily: theme.semiBold,
      fontSize: 11,
    },
    row: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 4 },
    tag: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: theme.radiusFull },
    tagText: { fontFamily: theme.bold, fontSize: 10, textTransform: "uppercase" },
    confidence: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: 11,
    },
    date: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 10,
      marginTop: 2,
    },
    emptyContainer: { alignItems: "center", marginTop: 60, gap: 12 },
    emptyText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
    },
  });


