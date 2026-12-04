// src/features/farmer/profile/edit-profile.styles.ts
import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createEditProfileStyles = (theme: Theme) =>
    StyleSheet.create({
        screen: {
            flex: 1,
            backgroundColor: theme.bgPrimary,
        },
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
            fontSize: theme.fontXl,
            textAlign: "center",
        },
        scrollContent: {
            padding: theme.spacingMd,
            paddingBottom: theme.spacingXl * 2,
        },
        avatarSection: {
            alignItems: "center",
            marginVertical: theme.spacingLg,
        },
        avatarContainer: {
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: theme.bgSecondary,
            borderWidth: 3,
            borderColor: theme.bgCard,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 4,
            position: "relative",
        },
        avatar: {
            width: "100%",
            height: "100%",
            borderRadius: 50,
        },
        editAvatarBtn: {
            position: "absolute",
            bottom: 0,
            right: 0,
            backgroundColor: theme.accentPrimary,
            width: 32,
            height: 32,
            borderRadius: 16,
            alignItems: "center",
            justifyContent: "center",
            borderWidth: 2,
            borderColor: theme.bgCard,
        },
        sectionHeading: {
            color: theme.textPrimary,
            fontFamily: theme.bold,
            fontSize: theme.fontLg,
            marginBottom: theme.spacingSm,
        },
        sectionSubText: {
            color: theme.textMuted,
            fontFamily: theme.regular,
            fontSize: theme.fontSm,
            marginBottom: theme.spacingMd,
        },
        formGroup: {
            marginBottom: theme.spacingMd,
        },
        label: {
            color: theme.textSecondary,
            fontFamily: theme.medium,
            fontSize: theme.fontSm,
            marginBottom: theme.spacingXs,
            marginLeft: 4,
        },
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
        // 👇 Simple Disabled Look (No Red) 👇
        inputDisabled: {
            backgroundColor: theme.bgSecondary, // Halka grey background
            borderColor: theme.borderLight,
        },
        inputIcon: {
            marginRight: theme.spacingSm,
        },
        inputText: {
            flex: 1,
            color: theme.textPrimary,
            fontFamily: theme.medium,
            fontSize: theme.fontMd,
            height: "100%",
        },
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
        buttonPressed: {
            opacity: 0.8,
        },
        buttonText: {
            color: theme.textOnImage,
            fontFamily: theme.bold,
            fontSize: theme.fontMd,
        },
    });