import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createSetAvailabilityStyles = (theme: Theme) =>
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
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingMd,
      paddingBottom: theme.spacingXl * 2,
    },
    
    // --- Top Illustration Area ---
    topArea: {
      alignItems: "center",
      marginBottom: theme.spacingLg,
      marginTop: theme.spacingSm,
    },
    title: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontLg,
      marginBottom: theme.spacingXs,
    },
    subtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
      paddingHorizontal: theme.spacingLg,
      lineHeight: 20,
    },

    // --- Form Fields ---
    formGroup: {
      gap: theme.spacingXs + 2,
      marginBottom: theme.spacingMd,
    },
    label: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm + 1,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      height: 50,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.bgInput,
      paddingHorizontal: theme.spacingMd,
    },
    inputText: {
      flex: 1,
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
    },
    inputPlaceholder: {
      color: theme.textMuted,
    },
    
    // --- Skills Section ---
    skillsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacingSm,
      marginBottom: theme.spacingMd,
    },
    skillChip: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.accentUltraLight,
      paddingHorizontal: theme.spacingSm,
      paddingVertical: theme.spacingXs,
      borderRadius: theme.radiusFull,
      borderWidth: 1,
      borderColor: theme.accentPrimary,
    },
    skillText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    
    // Add Skill Button inside Input
    addSkillBtn: {
      backgroundColor: theme.accentPrimary,
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingXs,
      borderRadius: theme.radiusSm,
      marginLeft: theme.spacingSm,
    },
    addSkillBtnText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },

    // --- Footer Button ---
    footer: {
      paddingHorizontal: theme.spacingMd,
      paddingTop: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
    },
    button: {
      height: 52,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
    },
    buttonPressed: {
      opacity: 0.7,
    },
    buttonText: {
      color: "#FFFFFF",
      fontFamily: theme.bold,
      fontSize: theme.fontMd + 1,
    },
  });
  