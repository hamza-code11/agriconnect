import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createCropDetailsStyles = (theme: Theme) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: theme.bgPrimary },
    header: { height: 52, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: theme.spacingMd },
    headerSide: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
    headerTitle: { flex: 1, color: theme.textPrimary, fontFamily: theme.bold, fontSize: theme.fontXl, textAlign: "center" },
    scrollContent: { paddingBottom: theme.spacingXl * 2 },
    
    // --- Yahan heroImage add kiya gaya hai ---
    heroImage: {
      width: "100%",
      height: 180,
      backgroundColor: theme.bgSecondary,
    },

    tabsContainer: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: theme.borderColor, paddingHorizontal: theme.spacingMd, marginTop: theme.spacingSm },
    tabBtn: { flex: 1, alignItems: "center", paddingVertical: theme.spacingMd, borderBottomWidth: 2, borderBottomColor: "transparent" },
    tabBtnActive: { borderBottomColor: theme.accentPrimary },
    tabText: { color: theme.textSecondary, fontFamily: theme.medium, fontSize: theme.fontMd },
    tabTextActive: { color: theme.textPrimary, fontFamily: theme.bold },
    content: { paddingHorizontal: theme.spacingMd, paddingTop: theme.spacingLg, gap: theme.spacingLg },
    sectionTitle: { color: theme.textPrimary, fontFamily: theme.extraBold, fontSize: theme.fontLg, marginBottom: theme.spacingSm },
    progressCard: { flexDirection: "row", alignItems: "center", backgroundColor: theme.bgCard, padding: theme.spacingMd, borderRadius: theme.radiusLg, borderWidth: 1, borderColor: theme.borderColor, gap: theme.spacingLg, marginBottom: theme.spacingSm },
    circleContainer: { width: 100, height: 100, borderRadius: 50, borderWidth: 8, borderColor: theme.accentUltraLight, borderTopColor: theme.accentPrimary, borderRightColor: theme.accentPrimary, borderBottomColor: theme.accentPrimary, alignItems: "center", justifyContent: "center", transform: [{ rotate: "-45deg" }] },
    circleInner: { alignItems: "center", justifyContent: "center", transform: [{ rotate: "45deg" }] },
    circlePercent: { color: theme.accentPrimaryDark, fontFamily: theme.extraBold, fontSize: theme.fontXl },
    circleStatus: { color: theme.textSecondary, fontFamily: theme.medium, fontSize: theme.fontXs },
    infoList: { flex: 1, gap: theme.spacingMd },
    infoRow: { flexDirection: "row", alignItems: "flex-start", gap: theme.spacingSm },
    infoTextGroup: { flex: 1, gap: 2 },
    infoLabel: { color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontXs },
    infoValue: { color: theme.textPrimary, fontFamily: theme.semiBold, fontSize: theme.fontSm + 1 },
    timelineList: { gap: theme.spacingMd, paddingLeft: theme.spacingSm },
    timelineItem: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    timelineLeft: { flexDirection: "row", alignItems: "center", gap: theme.spacingSm },
    timelineRight: { flexDirection: "row", alignItems: "center", gap: theme.spacingXs },
    stageName: { color: theme.textPrimary, fontFamily: theme.medium, fontSize: theme.fontSm + 1 },
    stageNamePending: { color: theme.textMuted },
    stageDate: { color: theme.textSecondary, fontFamily: theme.regular, fontSize: theme.fontSm },
    stageDatePending: { color: theme.textMuted, fontFamily: theme.medium },
    
    formGroup: { gap: theme.spacingXs + 2 },
    label: { color: theme.textPrimary, fontFamily: theme.semiBold, fontSize: theme.fontSm + 1 },
    inputContainer: { flexDirection: "row", alignItems: "center", height: 50, borderWidth: 1, borderColor: theme.borderColor, borderRadius: theme.radiusMd, backgroundColor: theme.bgInput, paddingHorizontal: theme.spacingMd },
    inputText: { flex: 1, color: theme.textPrimary, fontFamily: theme.regular, fontSize: theme.fontMd },
    button: { height: 50, alignItems: "center", justifyContent: "center", borderRadius: theme.radiusMd, backgroundColor: theme.accentPrimary, marginTop: theme.spacingSm },
    buttonText: { color: "#FFFFFF", fontFamily: theme.bold, fontSize: theme.fontMd + 1 },
  });