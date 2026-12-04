import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createLabourDetailsStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.bgPrimary },
    header: { height: 52, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: theme.spacingMd },
    headerSide: { width: 50, height: 40, alignItems: "center", justifyContent: "center" },
    headerTitle: { flex: 1, color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontXl, textAlign: "center" },
    
    scrollContent: { padding: theme.spacingMd, paddingBottom: theme.spacingXl },
    
    summaryCard: { backgroundColor: theme.bgCard, padding: theme.spacingMd, borderRadius: theme.radiusLg, borderWidth: 1, borderColor: theme.borderColor, marginBottom: theme.spacingLg },
    summaryRow: { flexDirection: "row", alignItems: "center", gap: theme.spacingSm, marginTop: theme.spacingSm },
    summaryText: { color: theme.textSecondary, fontFamily: theme.medium, fontSize: theme.fontSm + 1 },

    statusBadge: { paddingHorizontal: theme.spacingSm, paddingVertical: 4, borderRadius: theme.radiusFull, alignItems: 'center', justifyContent: 'center' },
    badgeOpen: { backgroundColor: theme.successLight },
    badgeClosed: { backgroundColor: theme.dangerLight },
    statusText: { fontFamily: theme.bold, fontSize: theme.fontXs, textTransform: "capitalize" },
    textOpen: { color: theme.success },
    textClosed: { color: theme.danger },

    offersHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: theme.spacingMd },
    sectionTitle: { color: theme.textPrimary, fontFamily: theme.extraBold, fontSize: theme.fontLg },
    emptyOffers: { alignItems: "center", paddingVertical: theme.spacingXl },
    emptyText: { color: theme.textMuted, fontFamily: theme.regular, fontSize: theme.fontSm },

    offerCard: { 
      backgroundColor: theme.bgCard, 
      padding: theme.spacingMd, 
      borderRadius: theme.radiusLg, 
      borderWidth: 1, 
      borderColor: theme.borderColor, 
      marginBottom: theme.spacingMd,
      gap: theme.spacingMd
    },
    offerHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.bgSecondary },
    workerDetails: { flex: 1, gap: 2 },
    workerName: { color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontMd },
    phoneText: { color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontXs },
    priceText: { color: theme.textPrimary, fontFamily: theme.extraBold, fontSize: theme.fontMd },

    btnRow: {
      flexDirection: "row",
      gap: theme.spacingSm,
    },
    msgBtn: { 
      flex: 1,
      flexDirection: "row",
      gap: 6,
      paddingVertical: 10, 
      borderRadius: theme.radiusMd, 
      backgroundColor: theme.bgTertiary, 
      borderWidth: 1, 
      borderColor: theme.borderColor,
      alignItems: "center",
      justifyContent: "center",
    },
    msgBtnText: { color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontSm },
    
    acceptBtn: { 
      flex: 1,
      flexDirection: "row",
      gap: 6,
      paddingVertical: 10, 
      borderRadius: theme.radiusMd, 
      backgroundColor: theme.accentPrimary,
      alignItems: "center",
      justifyContent: "center",
    },
    acceptBtnText: { color: theme.textOnImage, fontFamily: theme.bold, fontSize: theme.fontSm },
  });