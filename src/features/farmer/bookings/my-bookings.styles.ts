import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createMyBookingsStyles = (theme: Theme) =>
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
    tabsContainer: {
      flexDirection: "row",
      gap: theme.spacingSm,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
    },
    tabBtn: {
      flex: 1,
      height: 40,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radiusFull,
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.bgCard,
    },
    tabBtnActive: {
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
    listContent: {
      padding: theme.spacingMd,
      gap: theme.spacingMd,
      paddingBottom: theme.spacingXl * 2,
    },
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      padding: theme.spacingMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      gap: theme.spacingMd,
    },
    statusBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      alignSelf: "flex-start",
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: theme.radiusFull,
    },
    statusText: {
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
    machineRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingMd,
    },
    machineImage: {
      width: 70,
      height: 70,
      borderRadius: theme.radiusMd,
    },
    machineName: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      marginBottom: 2,
    },
    locationRow: { flexDirection: "row", alignItems: "center", gap: 4 },
    locationText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    priceText: {
      color: theme.accentPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
      marginTop: 4,
    },
    detailsBox: {
      backgroundColor: theme.bgSecondary,
      borderRadius: theme.radiusMd,
      padding: theme.spacingMd,
      gap: 8,
    },
    detailRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    detailLabel: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },
    detailValue: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    totalRow: {
      borderTopWidth: 1,
      borderTopColor: theme.borderColor,
      paddingTop: 8,
      marginTop: 4,
    },
    totalLabel: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    totalValue: {
      color: theme.accentPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd,
    },
    providerRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
      paddingTop: theme.spacingSm,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    providerAvatar: {
      width: 36,
      height: 36,
      borderRadius: theme.radiusFull,
    },
    providerLabel: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    providerName: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    bookingCodeBox: {
      alignItems: "flex-end",
    },
    bookingCodeLabel: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    bookingCodeText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    emptyContainer: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: theme.spacingXl * 3,
      gap: theme.spacingSm,
    },
    emptyText: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    emptySubText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
    },
  });
  