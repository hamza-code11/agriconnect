import { StyleSheet } from "react-native";

import type { Theme } from "@/constants/theme";

export const createStyles = (theme: Theme, topInset: number, bottomInset: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.bgPrimary,
      paddingBottom: bottomInset,
    },

    // Image top se laga hua, full width
    illustrationContainer: {
      flex: 1.25,
      width: "100%",
    },

    imageWrapper: {
      flex: 1,
      width: "100%",
      overflow: "hidden",
      backgroundColor: theme.bgPrimary,
    },

    illustration: {
      width: "100%",
      height: "100%",
    },

    // Back button: circle ke andar, image ke upar overlay
    backButton: {
      position: "absolute",
      top: topInset + theme.spacingSm,
      left: theme.spacingLg,
      width: 40,
      height: 40,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.bgCard,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: theme.textPrimary,
      shadowOpacity: 0.12,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 3,
    },

    fadeBottom: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      height: "45%",
    },

    content: {
      alignItems: "center",
      paddingHorizontal: theme.spacingXl,
      paddingTop: theme.spacingXs,
    },

    title: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.font3Xl,
      lineHeight: theme.font3Xl + 6,
      textAlign: "center",
    },

    description: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontMd,
      lineHeight: theme.fontMd + 7,
      textAlign: "center",
      marginTop: theme.spacingMd - 4,
      maxWidth: 320,
    },

    pagination: {
      paddingVertical: theme.spacingLg + 4,
    },

    footer: {
      paddingHorizontal: theme.spacingLg,
      paddingBottom: theme.spacingMd - 4,
      alignItems: "center",
    },

    button: {
      width: "100%",
      height: 52,
      borderRadius: theme.radiusMd,
      backgroundColor: theme.accentPrimary,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacingSm + 2,
    },

    buttonText: {
      color: theme.bgCard,
      fontFamily: theme.bold,
      fontSize: theme.fontMd + 1,
    },

    skipButton: {
      paddingVertical: theme.spacingMd - 4,
    },

    skipText: {
      color: theme.textSecondary,
      fontFamily: theme.medium,
      fontSize: theme.fontSm,
    },
  });