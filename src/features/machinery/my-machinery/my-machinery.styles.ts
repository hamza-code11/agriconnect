import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createMyMachineryStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
    },
    // Naya Header (Fixed)
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      backgroundColor: theme.bgPrimary,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    headerSide: {
      width: 40,
      alignItems: "flex-start",
    },
    headerTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    
    // Tabs Styles
    tabsContainer: {
      flexDirection: "row",
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingMd,
      paddingBottom: theme.spacingSm,
      gap: theme.spacingSm,
    },
    tabBtn: {
      flex: 1,
      paddingVertical: theme.spacingSm,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusFull,
      borderWidth: 1,
      borderColor: theme.borderLight,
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
      paddingHorizontal: theme.spacingMd,
      paddingBottom: 120, // Floating bottom tab ke liye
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
    
    // Card Styles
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
    cardRow: {
      flexDirection: "row",
      marginBottom: theme.spacingMd,
    },
    imageContainer: {
      width: 90,
      height: 90,
      borderRadius: theme.radiusMd,
      overflow: "hidden",
      backgroundColor: theme.bgSecondary,
      marginRight: theme.spacingMd,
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
      marginRight: 8,
    },
    typeBadge: {
      backgroundColor: theme.accentUltraLight,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 2,
      borderRadius: theme.radiusSm,
    },
    typeText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: 10,
      textTransform: "uppercase",
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      marginTop: 4,
    },
    locationText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    priceRow: {
      flexDirection: "row",
      alignItems: "baseline",
      marginTop: 8,
    },
    priceText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    priceUnit: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      marginLeft: 4,
    },
    
    // Action Buttons
    actionRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: theme.spacingMd,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    statusRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    statusText: {
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    bookedDays: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 10,
      marginLeft: 2,
    },
    buttonsRow: {
      flexDirection: "row",
      gap: theme.spacingSm,
    },
    editBtn: {
      backgroundColor: theme.bgInput,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusFull,
      borderWidth: 1,
      borderColor: theme.borderFocus,
    },
    editBtnText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
    deleteBtn: {
      backgroundColor: theme.dangerLight,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusFull,
    },
    deleteBtnText: {
      color: theme.danger,
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },

    addBtn: {
      position: "absolute",
      bottom: 120,
      right: theme.spacingMd,
      width: 56,
      height: 56,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentPrimary,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: theme.accentPrimaryDark,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 6,
    },


    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
      padding: theme.spacingMd,
    },
    modalContainer: {
      width: "100%",
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusXl,
      padding: theme.spacingLg,
      alignItems: "center",
    },
    modalTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
      marginBottom: theme.spacingXs,
    },
    modalSubtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
      marginBottom: theme.spacingLg,
    },
    modalInput: {
      width: "100%",
      backgroundColor: theme.bgInput,
      borderRadius: theme.radiusMd,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXl,
      textAlign: "center",
      borderWidth: 1,
      borderColor: theme.borderColor,
      marginBottom: theme.spacingLg,
    },
    modalBtnRow: {
      flexDirection: "row",
      gap: theme.spacingMd,
      width: "100%",
    },
    modalBtn: {
      flex: 1,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusMd,
      alignItems: "center",
      justifyContent: "center",
    },
    modalBtnCancel: {
      backgroundColor: theme.bgSecondary,
    },
    modalBtnSubmit: {
      backgroundColor: theme.accentPrimary,
    },
    modalBtnTextCancel: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },
    modalBtnTextSubmit: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
  });