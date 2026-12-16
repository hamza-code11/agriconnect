import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createFarmerProfileStyles = (theme: Theme) =>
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
    
    // Top Farmer Info Card
    profileCard: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.bgCard,
      marginHorizontal: theme.spacingMd,
      marginTop: theme.spacingSm,
      marginBottom: theme.spacingMd,
      padding: theme.spacingMd,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    avatar: {
      width: 70,
      height: 70,
      borderRadius: 35,
      marginRight: theme.spacingMd,
    },
    infoCol: {
      flex: 1,
      gap: 4,
    },
    farmerName: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontLg,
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
    
    // Bade Green Buttons
    actionBtnsRow: {
      flexDirection: "row",
      gap: theme.spacingSm,
      marginTop: theme.spacingXs,
    },
    actionBtn: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.accentPrimary, 
      paddingHorizontal: theme.spacingMd, // Horizontal padding
      paddingVertical: 6, // Vertical padding kam kiya (height kam)
      borderRadius: theme.radiusFull, // Pill shape
      gap: 4,
    },
    actionBtnText: {
      color: "#FFFFFF", 
      fontFamily: theme.bold,
      fontSize: theme.fontXs, // Text size chota kiya
    },

    // Crops List Section
    sectionTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
      marginHorizontal: theme.spacingMd,
      marginBottom: theme.spacingSm,
    },
    list: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: theme.spacingXl,
      gap: theme.spacingSm,
    },
    
    // Crop Card
    cropCard: {
      flexDirection: "row",
      alignItems: "center",
      padding: theme.spacingSm + 2,
      borderRadius: theme.radiusLg,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderColor,
      marginHorizontal: theme.spacingMd,
      marginBottom: theme.spacingSm
    },
    cropImage: {
      width: 84,
      height: 84,
      borderRadius: theme.radiusMd,
      marginRight: theme.spacingMd,
    },
    cropInfo: {
      flex: 1, // Ye space leta hai
      gap: 2,
    },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd,
    },
    cropType: {
      color: theme.textMuted,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
      marginBottom: 4,
    },
    quantityText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      marginBottom: theme.spacingSm,
    },
    
    // Right Side (Price aur Button)
    rightCol: {
      alignItems: "flex-end",
      justifyContent: "space-between",
      height: 84, // Image ki height ke barabar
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
    
    // Bara Offer Button
    offerBtn: {
      backgroundColor: theme.accentPrimary,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: 6,
      borderRadius: theme.radiusFull,
      marginTop: "auto", // Neechy push karega
    },
    offerBtnText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
  });

