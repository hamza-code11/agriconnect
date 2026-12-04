import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createJobsStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      backgroundColor: theme.bgPrimary,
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
    headerContainer: {
      paddingTop: theme.spacingSm,
      paddingBottom: theme.spacingSm,
    },
    headerSubtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      marginBottom: theme.spacingMd,
    },
    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusFull,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      borderWidth: 1,
      borderColor: theme.borderLight,
      gap: theme.spacingSm,
      marginBottom: theme.spacingMd,
    },
    searchInput: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
      paddingVertical: 0,
    },
    listContent: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: 120,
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
    payBadge: {
      backgroundColor: theme.successLight,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 4,
      borderRadius: theme.radiusSm,
    },
    payText: {
      color: theme.success,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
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
    tagRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    tag: {
      backgroundColor: theme.bgInput,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 2,
      borderRadius: theme.radiusSm,
    },
    tagText: {
      color: theme.textSecondary,
      fontFamily: theme.semiBold,
      fontSize: 10,
      textTransform: "uppercase",
    },
    postedAt: {
      color: theme.textMuted,
      fontFamily: theme.regular,
      fontSize: 10,
    },
    
    // Buttons
    actionButtonsRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    offerBtn: {
      backgroundColor: theme.bgInput,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusFull,
      borderWidth: 1,
      borderColor: theme.borderFocus,
    },
    offerBtnText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
    applyBtn: {
      backgroundColor: theme.accentPrimary,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusFull,
    },
    applyBtnText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },

    // Naya Header Button (Set Availability)
    availabilityBtn: {
      backgroundColor: theme.accentUltraLight,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: 4,
      borderRadius: theme.radiusFull,
      borderWidth: 1,
      borderColor: theme.accentPrimary,
    },
    availabilityBtnText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: 10,
    },

    // Modals Common Styles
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
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 20,
      elevation: 10,
    },
    modalTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
      marginBottom: theme.spacingXs,
      textAlign: "center",
    },
    modalSubtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
      marginBottom: theme.spacingLg,
    },
    modalInput: {
      backgroundColor: theme.bgInput,
      borderRadius: theme.radiusMd,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      marginBottom: theme.spacingMd,
    },
    modalLabel: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
      marginBottom: 4,
      marginLeft: 4,
    },
    modalBtnRow: {
      flexDirection: "row",
      gap: theme.spacingMd,
      marginTop: theme.spacingSm,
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