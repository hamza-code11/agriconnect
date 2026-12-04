// src/features/farmer/sell-crop/my-sell-crops.styles.ts
import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createMySellCropsStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.bgPrimary },
    header: { height: 52, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: theme.spacingMd },
    headerSide: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
    headerTitle: { flex: 1, color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontXl, textAlign: "center" },
    list: { padding: theme.spacingMd, gap: theme.spacingMd, paddingBottom: theme.spacingXl * 2 },
    
    // Card Structure
    card: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      borderWidth: 1,
      borderColor: theme.borderColor,
      padding: theme.spacingSm,
      gap: theme.spacingSm,
    },
    cardRow: { flexDirection: "row", gap: theme.spacingSm },
    
    // Image
    imageContainer: {
      width: 90,
      height: 90,
      borderRadius: theme.radiusMd,
      overflow: "hidden",
      backgroundColor: theme.bgSecondary,
    },
    cardImage: { width: "100%", height: "100%" },
    
    // Details Column
    detailsCol: { flex: 1, justifyContent: "space-between" },
    topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
    cropName: { color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontMd, flex: 1, marginRight: theme.spacingXs },
    statusBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: theme.radiusSm },
    badgeOpen: { backgroundColor: theme.successLight },
    badgeClosed: { backgroundColor: theme.dangerLight },
    statusText: { fontFamily: theme.semiBold, fontSize: theme.fontXs - 1 },
    textOpen: { color: theme.success },
    textClosed: { color: theme.danger },
    
    // Info Rows
    infoRow: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
    infoText: { color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontXs },
    
    // Price
    priceRow: { flexDirection: "row", alignItems: "baseline", gap: 4, marginTop: theme.spacingXs },
    priceText: { color: theme.textPrimary, fontFamily: theme.extraBold, fontSize: theme.fontSm + 1 },
    priceUnit: { color: theme.textMuted, fontFamily: theme.medium, fontSize: theme.fontXs - 1 },

    // Footer
    cardFooter: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderTopWidth: 1,
      borderTopColor: theme.borderLight,
      paddingTop: theme.spacingSm,
      marginTop: theme.spacingXs,
    },
    postedOn: { color: theme.textMuted, fontFamily: theme.regular, fontSize: theme.fontXs },
    offerCountBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: theme.accentUltraLight, paddingHorizontal: 8, paddingVertical: 4, borderRadius: theme.radiusSm },
    offerCountText: { color: theme.accentPrimary, fontFamily: theme.semiBold, fontSize: theme.fontXs },

    // Empty & Footer
    empty: { alignItems: "center", justifyContent: "center", paddingTop: 60, paddingHorizontal: theme.spacingXl },
    emptyIcon: { width: 64, height: 64, borderRadius: 32, backgroundColor: theme.accentUltraLight, alignItems: "center", justifyContent: "center", marginBottom: theme.spacingMd },
    emptyTitle: { color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontLg, marginBottom: theme.spacingXs },
    emptyText: { color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontSm, textAlign: "center" },
    footer: { padding: theme.spacingMd, backgroundColor: theme.bgPrimary, borderTopWidth: 1, borderTopColor: theme.borderLight },
    button: { flexDirection: "row", alignItems: "center", justifyContent: "center", backgroundColor: theme.accentPrimary, height: 52, borderRadius: theme.radiusMd, gap: theme.spacingXs },
    buttonPressed: { opacity: 0.8 },
    buttonText: { color: theme.textOnImage, fontFamily: theme.bold, fontSize: theme.fontMd },
  });