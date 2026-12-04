import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createMyOffersStyles = (theme: Theme) =>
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
    listContent: {
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingMd,
      paddingBottom: theme.spacingXl * 2,
    },
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      padding: theme.spacingMd,
      marginBottom: theme.spacingMd,
      borderWidth: 1,
      borderColor: theme.borderLight,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 6,
      elevation: 3,
    },
    cardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: theme.spacingSm,
    },
    titleContainer: {
      flex: 1,
      paddingRight: theme.spacingSm,
    },
    jobTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      marginBottom: 2,
    },
    farmerName: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    detailsRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacingMd,
      marginBottom: theme.spacingMd,
      paddingBottom: theme.spacingMd,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    detailItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    detailText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    cardFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    offerAmountContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    offerLabel: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    offerAmount: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    originalPriceText: {
      color: theme.textMuted,
      fontSize: theme.fontXs,
      fontFamily: theme.regular,
      textDecorationLine: "line-through", // Original price ko strike-through kar diya
    },
    emptyContainer: {
      alignItems: "center",
      justifyContent: "center",
      marginTop: 60,
      gap: theme.spacingMd,
    },
    emptyText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
      textAlign: "center",
    },
  });