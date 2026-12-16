import { StyleSheet } from "react-native";

import type { Theme } from "@/constants/theme";

export const createCropsStyles = (theme: Theme) =>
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

    tabs: {
      flexDirection: "row",
      gap: theme.spacingSm,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
    },

    tabsScrollContainer: {
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      gap: theme.spacingSm,
      alignItems: "center",
    },

    tab: {
      height: 40,
      paddingHorizontal: 16,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radiusFull,
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.bgCard,
    },

    tabActive: {
      backgroundColor: theme.accentPrimary,
      borderColor: theme.accentPrimary,
    },

    tabText: {
      color: theme.textSecondary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },

    tabTextActive: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
    },

    list: {
      gap: theme.spacingSm,
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingSm,
      paddingBottom: theme.spacingMd,
    },

    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingMd,
      padding: theme.spacingSm + 2,
      borderRadius: theme.radiusLg,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },

    cardPressed: {
      opacity: 0.8,
    },

    cardImage: {
      width: 84,
      height: 100,
      borderRadius: theme.radiusMd,
    },

    cardFallback: {
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
    },

    cardInfo: {
      flex: 1,
      gap: 3,
    },

    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontLg,
    },

    cropAcres: {
      color: theme.textPrimary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm + 1,
    },

    cropMeta: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },

    empty: {
      alignItems: "center",
      paddingVertical: theme.spacingXl * 2,
      paddingHorizontal: theme.spacingLg,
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

    footer: {
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
    },

    button: {
      height: 52,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacingSm,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
    },

    buttonPressed: {
      opacity: 0.7,
    },

    buttonText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontMd + 1,
    },
  });


  