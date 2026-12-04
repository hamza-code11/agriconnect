import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createMachineryStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.bgPrimary },
    header: { height: 52, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: theme.spacingMd },
    headerSide: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
    headerTitle: { flex: 1, color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontXl, textAlign: "center" },
    
    // 👇 NAYI STYLING: Search Container 👇
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.bgInput,
      marginHorizontal: theme.spacingMd,
      marginTop: theme.spacingSm,
      marginBottom: theme.spacingXs,
      paddingHorizontal: theme.spacingSm,
      height: 44,
      borderRadius: theme.radiusMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    searchIcon: {
      marginRight: theme.spacingXs,
    },
    searchInput: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      height: "100%",
    },
    
    // 👇 NAYI STYLING: Jab kuch na mile 👇
    emptyState: {
      alignItems: "center",
      justifyContent: "center",
      paddingTop: 40,
    },
    emptyText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
    },

    list: { padding: theme.spacingMd, gap: theme.spacingMd, paddingBottom: theme.spacingXl * 2 },
    
    // ... (baaki purani styling waise hi rahegi)
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: theme.spacingSm,
      gap: theme.spacingSm,
    },
    cardRow: {
      flexDirection: "row",
      gap: theme.spacingSm,
    },
    imageContainer: {
      width: 100,
      height: 100,
      borderRadius: theme.radiusMd,
      overflow: "hidden",
      backgroundColor: theme.bgSecondary,
    },
    cardImage: {
      width: "100%",
      height: "100%",
    },
    detailsCol: {
      flex: 1,
      justifyContent: "space-between",
    },
    topRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    machineName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      flex: 1,
      marginRight: theme.spacingXs,
    },
    typeBadge: {
      backgroundColor: theme.accentUltraLight,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: theme.radiusSm,
    },
    typeText: {
      color: theme.accentPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontXs - 1,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      marginTop: 2,
    },
    locationText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "baseline",
      gap: 4,
      marginTop: theme.spacingXs,
    },
    priceText: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontSm + 1,
    },
    priceUnit: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontXs - 1,
    },
    ownerRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
      paddingTop: theme.spacingSm,
      marginTop: theme.spacingXs,
    },
    ownerInfo: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    ownerAvatar: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: theme.bgSecondary,
    },
    ownerName: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    actionBtns: {
      flexDirection: "row",
      gap: theme.spacingXs,
    },
    iconBtn: {
      width: 32,
      height: 32,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.bgSecondary,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    iconBtnDisabled: {
      opacity: 0.5,
    }
  });
  