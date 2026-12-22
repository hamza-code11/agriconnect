// src/features/buyer/crops/crops.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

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

    // Search
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusFull,
      paddingHorizontal: theme.spacingMd,
      marginHorizontal: theme.spacingMd,
      marginTop: theme.spacingSm,
      marginBottom: theme.spacingMd,
      height: 48,
      borderWidth: 1,
      borderColor: theme.borderLight,
    },
    searchIcon: {
      marginRight: theme.spacingSm,
    },
    searchInput: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
      height: "100%",
    },

    // List
    list: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: theme.spacingXl,
    },

    // Card — new professional design
    categoryCard: {
      flexDirection: "row",
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      marginBottom: theme.spacingMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      overflow: "hidden",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 6,
      elevation: 2,
    },
    categoryCardPressed: {
      opacity: 0.9,
      transform: [{ scale: 0.99 }],
    },
    accentBar: {
      width: 4,
      backgroundColor: theme.accentPrimary,
    },
    cardContent: {
      flex: 1,
      padding: theme.spacingMd,
      gap: theme.spacingSm,
    },

    // Header — icon + name
    cardHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    iconBadge: {
      width: 40,
      height: 40,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
    },
    categoryName: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontLg,
      flex: 1,
    },

    // Footer — count + view
    cardFooter: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingTop: theme.spacingSm,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    countBadge: {
      flexDirection: "row",
      alignItems: "baseline",
      gap: 4,
    },
    countNumber: {
      color: theme.accentPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontLg,
    },
    countLabel: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },

    viewBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 4,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
    },
    viewBtnText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },

    // States
    centerFill: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      gap: 12,
    },
    emptyContainer: {
      alignItems: "center",
      marginTop: 40,
      gap: theme.spacingSm,
    },
    emptyText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
    },
  });
  