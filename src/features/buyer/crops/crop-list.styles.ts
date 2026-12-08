import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createCropListStyles = (theme: Theme) =>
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
    list: {
      padding: theme.spacingMd,
      gap: theme.spacingMd,
      paddingBottom: theme.spacingXl,
    },
    // Card Layout (Image left, Info right, Farmer row bottom)
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: theme.spacingSm + 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
    },
    cropImage: {
      width: 84,
      height: 84,
      borderRadius: theme.radiusMd,
      marginRight: theme.spacingMd,
    },
    cropInfo: {
      flex: 1,
      gap: 2,
    },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd,
    },
    quantityText: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      marginTop: 2,
    },
    rightCol: {
      alignItems: "flex-end",
      justifyContent: "space-between",
      height: 84,
    },
    priceContainer: {
      alignItems: "flex-end",
    },
    cropPrice: {
      color: theme.accentPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontLg,
    },
    cropUnit: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 10,
    },
    offerBtn: {
      backgroundColor: theme.accentPrimary,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 4,
      borderRadius: theme.radiusFull,
      marginTop: "auto",
    },
    offerBtnText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: 10,
    },
    // 👇 Naya Farmer Row (Card ke andar neechy)
    farmerRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      marginTop: theme.spacingSm,
      paddingTop: theme.spacingSm,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    farmerAvatar: {
      width: 24,
      height: 24,
      borderRadius: 12,
    },
    farmerName: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
      flex: 1, // Taake arrow right par chala jaye
    },
  });
  