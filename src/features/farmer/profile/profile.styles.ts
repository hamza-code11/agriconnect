// src/features/farmer/profile/profile.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createProfileStyles = (theme: Theme) =>
    StyleSheet.create({
        screen: {
            flex: 1,
            backgroundColor: theme.bgPrimary,
        },

        // Header
        header: {
            height: 56,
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
            fontSize: theme.fontLg,
            textAlign: "center",
        },

        scrollContent: {
            paddingHorizontal: theme.spacingLg,
            paddingBottom: theme.spacingXl,
        },

        // Profile info
        profileSection: {
            alignItems: "center",
            marginTop: theme.spacingMd,
            marginBottom: theme.spacingLg,
        },
        avatarContainer: {
            width: 84,
            height: 84,
            borderRadius: theme.radiusFull,
            backgroundColor: theme.bgTertiary,
            marginBottom: theme.spacingSm + 4,
            overflow: "hidden",
            borderWidth: 2,
            borderColor: theme.bgCard,
            shadowColor: theme.overlayDark,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.12,
            shadowRadius: 6,
            elevation: 3,
        },
        avatar: {
            width: "100%",
            height: "100%",
        },
        name: {
            color: theme.textPrimary,
            fontFamily: theme.bold,
            fontSize: theme.fontLg,
            marginBottom: 2,
        },
        role: {
            color: theme.textSecondary,
            fontFamily: theme.regular,
            fontSize: theme.fontSm,
        },

        // Menu
        menuList: {
            gap: theme.spacingXs,
        },
        menuItem: {
            minHeight: 62,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: theme.spacingMd,
            backgroundColor: theme.bgPrimary,
            borderRadius: theme.radiusMd,
            // borderWidth: 1,
            borderBottomWidth: 1,
            borderColor: theme.borderColor,
            // shadowColor: theme.overlayDark,
            // shadowOffset: { width: 0, height: 2 },
            // shadowOpacity: 0.05,
            // shadowRadius: 6,
            // elevation: 1,
        },
        menuLeft: {
            flexDirection: "row",
            alignItems: "center",
            gap: theme.spacingMd - 2,
        },
        menuText: {
            color: theme.textPrimary,
            fontFamily: theme.semiBold,
            fontSize: theme.fontSm + 1,
        },
        pressed: {
            opacity: 0.7,
        },

        // Logout
        logoutItem: {
            borderColor: theme.dangerLight,
            marginTop: theme.spacingSm,
        },
        logoutText: {
            color: theme.danger,
            fontFamily: theme.semiBold,
            fontSize: theme.fontSm + 1,
        },
    });
    