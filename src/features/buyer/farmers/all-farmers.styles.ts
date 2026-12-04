import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createAllFarmersStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
    },
    header: {
      height: 56,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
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
      fontSize: theme.fontLg,
      textAlign: "center",
    },
    
    // Search Bar Styles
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

    // Main List Container (Single Card)
    listContent: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: 40,
    },
    mainCard: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderLight,
      overflow: "hidden", // Taake list borders andar rahen
    },

    // Farmer Item (Row inside mainCard)
    card: {
      flexDirection: "row",
      alignItems: "center",
      padding: theme.spacingMd,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight, // Separator
    },
    imageContainer: {
      width: 50,
      height: 50,
      borderRadius: 25,
      marginRight: theme.spacingMd,
      position: "relative",
    },
    image: {
      width: "100%",
      height: "100%",
      borderRadius: 25,
    },
    verifiedBadge: {
      position: "absolute",
      bottom: 0,
      right: 0,
      backgroundColor: "#1DA1F2",
      width: 16,
      height: 16,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: theme.bgCard,
    },
    infoContainer: {
      flex: 1,
    },
    name: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      marginBottom: 4,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    locationText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },
    arrowIcon: {
      marginLeft: theme.spacingSm,
    },
    
    emptyContainer: {
      alignItems: "center",
      justifyContent: "center",
      marginTop: 40,
      gap: theme.spacingSm,
    },
    emptyText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontMd,
    },
  });
  