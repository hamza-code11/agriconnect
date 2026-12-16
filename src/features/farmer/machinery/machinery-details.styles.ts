// src/features/farmer/machinery/machinery-details.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createMachineryDetailsStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.bgPrimary },
    header: {
      height: 52, flexDirection: "row", alignItems: "center",
      justifyContent: "space-between", paddingHorizontal: theme.spacingMd,
    },
    headerSide: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
    headerTitle: {
      flex: 1, color: theme.textPrimary, fontFamily: theme.bold,
      fontSize: theme.fontLg, textAlign: "center",
    },
    scrollContent: {
      padding: theme.spacingMd, gap: theme.spacingMd, paddingBottom: theme.spacingXl * 2,
    },
    heroContainer: {
      width: "100%", height: 220, borderRadius: theme.radiusLg,
      overflow: "hidden", backgroundColor: theme.bgSecondary,
    },
    heroImage: { width: "100%", height: "100%" },
    availBadge: {
      position: "absolute", top: 12, left: 12,
      flexDirection: "row", alignItems: "center", gap: 6,
      paddingHorizontal: 10, paddingVertical: 5, borderRadius: theme.radiusFull,
    },
    dot: { width: 6, height: 6, borderRadius: 3 },
    availText: { fontFamily: theme.semiBold, fontSize: theme.fontXs },
    infoSection: {
      backgroundColor: theme.bgCard, borderRadius: theme.radiusLg,
      borderWidth: 1, borderColor: theme.borderColor,
      padding: theme.spacingMd, gap: theme.spacingSm,
    },
    nameRow: {
      flexDirection: "row", justifyContent: "space-between",
      alignItems: "flex-start", gap: theme.spacingSm,
    },
    name: { flex: 1, color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontXl },
    typeBadge: {
      backgroundColor: theme.accentUltraLight,
      paddingHorizontal: 8, paddingVertical: 3, borderRadius: theme.radiusSm,
    },
    typeText: { color: theme.accentPrimary, fontFamily: theme.semiBold, fontSize: theme.fontXs },
    row: { flexDirection: "row", alignItems: "center", gap: 4 },
    metaText: { color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontSm },
    priceBox: {
      marginTop: theme.spacingXs, paddingTop: theme.spacingSm,
      borderTopWidth: 1, borderTopColor: theme.borderLight,
    },
    priceLabel: { color: theme.textMuted, fontFamily: theme.medium, fontSize: theme.fontXs },
    priceValueRow: { flexDirection: "row", alignItems: "baseline", gap: 4 },
    priceValue: { color: theme.accentPrimary, fontFamily: theme.extraBold, fontSize: theme.font2Xl },
    priceUnit: { color: theme.textMuted, fontFamily: theme.medium, fontSize: theme.fontSm },
    ownerCard: {
      backgroundColor: theme.bgCard, borderRadius: theme.radiusLg,
      borderWidth: 1, borderColor: theme.borderColor,
      padding: theme.spacingMd, gap: theme.spacingMd,
    },
    sectionHeading: { color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontMd },
    ownerTop: { flexDirection: "row", gap: theme.spacingSm, alignItems: "center" },
    ownerAvatarLg: { width: 56, height: 56, borderRadius: 28, backgroundColor: theme.bgSecondary },
    ownerNameLg: { color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontMd },
    ownerMeta: { color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontXs },
    ownerActions: { flexDirection: "row", gap: theme.spacingSm },
    actionBtn: {
      flex: 1, flexDirection: "row", alignItems: "center",
      justifyContent: "center", gap: 6, height: 44, borderRadius: theme.radiusMd,
    },
    msgBtn: {
      backgroundColor: theme.accentUltraLight,
      borderWidth: 1, borderColor: theme.accentPrimary,
    },
    msgBtnText: { color: theme.accentPrimary, fontFamily: theme.semiBold, fontSize: theme.fontSm },
    callBtn: { backgroundColor: theme.accentPrimary },
    callBtnText: { color: theme.textOnImage, fontFamily: theme.semiBold, fontSize: theme.fontSm },
    moreSection: { gap: theme.spacingSm },
    miniCard: {
      flexDirection: "row", alignItems: "center", gap: theme.spacingSm,
      backgroundColor: theme.bgCard, borderRadius: theme.radiusMd,
      borderWidth: 1, borderColor: theme.borderColor, padding: theme.spacingSm,
    },
    miniImage: { width: 60, height: 60, borderRadius: theme.radiusSm, backgroundColor: theme.bgSecondary },
    miniName: { color: theme.textPrimary, fontFamily: theme.semiBold, fontSize: theme.fontSm },
    miniMeta: { color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontXs },
    miniPrice: { color: theme.accentPrimary, fontFamily: theme.bold, fontSize: theme.fontXs, marginTop: 2 },



    // Booking Code Section
    codeSection: {
      marginHorizontal: theme.spacingMd,
      marginTop: theme.spacingMd,
      gap: 8,
    },
    codeBtn: {
      backgroundColor: theme.accentPrimary,
    },
    codeHint: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
      textAlign: "center",
    },

    // Modal
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      alignItems: "center",
      justifyContent: "center",
      padding: theme.spacingMd,
    },
    modalBox: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      padding: theme.spacingLg,
      width: "100%",
      alignItems: "center",
      gap: 12,
    },
    modalTitle: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    modalSubtitle: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontSm,
      textAlign: "center",
    },
    codeBox: {
      backgroundColor: theme.accentUltraLight,
      borderRadius: theme.radiusMd,
      paddingVertical: 14,
      paddingHorizontal: 24,
      marginVertical: 8,
      borderWidth: 1,
      borderColor: theme.accentPrimary,
      borderStyle: "dashed",
    },
    codeText: {
      color: theme.accentPrimary,
      fontFamily: theme.extraBold,
      fontSize: 24,
      letterSpacing: 2,
    },
    modalBtn: {
      backgroundColor: theme.accentPrimary,
      paddingVertical: 12,
      paddingHorizontal: 32,
      borderRadius: theme.radiusMd,
      marginTop: 8,
    },
    modalBtnText: {
      color: theme.textOnImage,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },


    copyBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: theme.radiusFull,
      marginTop: 8,
    },
    copyBtnText: {
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },

    
  });
