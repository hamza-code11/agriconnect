import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createAddMachineryStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.bgPrimary },
    header: {
      height: 56,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacingMd,
    },
    headerSide: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
    headerTitle: { flex: 1, color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontXl, textAlign: "center" },
    scrollContent: { padding: theme.spacingMd, paddingBottom: theme.spacingXl * 2 },
    
    imageSection: { alignItems: "center", marginVertical: theme.spacingLg },
    imageContainer: {
      width: "100%",
      height: 180,
      borderRadius: theme.radiusLg,
      overflow: "hidden",
      backgroundColor: theme.bgSecondary,
      borderWidth: 1,
      borderColor: theme.borderLight,
      borderStyle: "dashed",
      position: "relative",
      alignItems: "center",
      justifyContent: "center",
    },
    machineImage: { width: "100%", height: "100%" },
    uploadPlaceholder: { alignItems: "center", gap: theme.spacingSm },
    uploadText: { color: theme.textMuted, fontFamily: theme.medium, fontSize: theme.fontSm },

    formGroup: { marginBottom: theme.spacingMd },
    label: { color: theme.textSecondary, fontFamily: theme.medium, fontSize: theme.fontSm, marginBottom: theme.spacingXs, marginLeft: 4 },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusMd,
      borderWidth: 1,
      borderColor: theme.borderColor,
      paddingHorizontal: theme.spacingMd,
      height: 52,
    },
    inputText: { flex: 1, color: theme.textPrimary, fontFamily: theme.medium, fontSize: theme.fontMd, height: "100%" },
    
    footer: {
      padding: theme.spacingMd,
      backgroundColor: theme.bgPrimary,
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
    },
    button: {
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.accentPrimary,
      height: 52,
      borderRadius: theme.radiusMd,
    },
    buttonPressed: { opacity: 0.8 },
    buttonText: { color: theme.textOnImage, fontFamily: theme.bold, fontSize: theme.fontMd },
  });
  