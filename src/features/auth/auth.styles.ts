import { StyleSheet } from "react-native";

import type { Theme } from "@/constants/theme";

export const createAuthStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
    },

    scroll: {
      flexGrow: 1,
      paddingHorizontal: theme.spacingLg,
      paddingBottom: theme.spacingXl,
    },

    // Top bar / back button
    topBar: {
      height: 48,
      justifyContent: "center",
      marginTop: theme.spacingXs,
    },

    backButton: {
      width: 40,
      height: 40,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderColor,
      alignItems: "center",
      justifyContent: "center",
    },

    // Header
    header: {
      alignItems: "center",
      marginTop: theme.spacingMd,
      marginBottom: theme.spacingXl,
    },

    logoCircle: {
      width: 72,
      height: 72,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: theme.spacingMd,
    },

    title: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.font3Xl,
      textAlign: "center",
    },

    subtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
      lineHeight: theme.fontMd + 7,
      textAlign: "center",
      marginTop: theme.spacingSm,
      maxWidth: 300,
    },

    // Form
    form: {
      gap: theme.spacingMd,
    },

    field: {
      gap: theme.spacingSm - 2,
    },

    label: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
    },

    inputContainer: {
      height: 52,
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm + 2,
      paddingHorizontal: theme.spacingMd,
      borderRadius: theme.radiusMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.bgInput,
    },

    inputContainerFocused: {
      borderColor: theme.borderFocus,
      backgroundColor: theme.bgCard,
    },

    inputContainerError: {
      borderColor: theme.danger,
      backgroundColor: theme.dangerLight,
    },

    input: {
      flex: 1,
      height: "100%",
      color: theme.textPrimary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
    },

    errorText: {
      color: theme.danger,
      fontFamily: theme.medium,
      fontSize: theme.fontXs + 1,
    },

    // Remember me / forgot
    rowBetween: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    rememberRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },

    rememberText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
    },

    link: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },

    // Buttons
    button: {
      height: 52,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
      alignItems: "center",
      justifyContent: "center",
      marginTop: theme.spacingSm,
    },

    buttonDisabled: {
      opacity: 0.6,
    },

    buttonText: {
      color: theme.bgCard,
      fontFamily: theme.bold,
      fontSize: theme.fontMd + 1,
    },

    // Footer
    footer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginTop: theme.spacingXl,
      gap: theme.spacingXs,
    },

    footerText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
    },

    resendRow: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: theme.spacingXs,
      marginTop: theme.spacingMd,
    },

    // OTP
    otpRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: theme.spacingSm,
    },

    otpBox: {
      flex: 1,
      height: 56,
      borderRadius: theme.radiusMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.bgInput,
      alignItems: "center",
      justifyContent: "center",
    },

    otpBoxActive: {
      borderColor: theme.borderFocus,
      backgroundColor: theme.bgCard,
    },

    otpBoxFilled: {
      borderColor: theme.accentPrimary,
    },

    otpText: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXl,
    },

    otpHiddenInput: {
      ...StyleSheet.absoluteFill,
      opacity: 0,
    },
  });