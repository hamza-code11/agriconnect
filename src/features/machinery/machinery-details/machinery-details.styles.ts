import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createMachineryDetailsStyles = (theme: Theme) =>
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
      paddingBottom: theme.spacingXl * 2,
    },
    heroImage: {
      width: "100%",
      height: 220,
      backgroundColor: theme.bgSecondary,
    },
    card: {
      backgroundColor: theme.bgCard,
      marginHorizontal: theme.spacingMd,
      marginTop: theme.spacingMd,
      padding: theme.spacingMd,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    machineName: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontXl,
      marginBottom: 6,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      marginBottom: 12,
    },
    locationText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "baseline",
      gap: 4,
    },
    priceValue: {
      color: theme.accentPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontXl + 2,
    },
    priceUnit: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
    },
    sectionTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      marginBottom: theme.spacingSm,
    },
    statusHeader: {
      marginBottom: theme.spacingMd,
    },
    statusBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      alignSelf: "flex-start",
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: theme.radiusFull,
    },
    statusBadgeText: {
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    bookingInfoList: {
      gap: theme.spacingSm,
    },
    infoRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 6,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    infoLabel: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },
    infoValue: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    availableDateBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: theme.accentUltraLight,
      padding: theme.spacingMd,
      borderRadius: theme.radiusMd,
      marginTop: theme.spacingSm,
    },
    availableDateText: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },
    availableBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: theme.accentUltraLight,
      padding: theme.spacingMd,
      borderRadius: theme.radiusMd,
    },
    availableText: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
    },
  });

  