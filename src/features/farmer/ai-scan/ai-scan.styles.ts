// src/features/farmer/ai-scan/ai-scan.styles.ts
import type { Theme } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const createAiScanStyles = (theme: Theme) =>
    StyleSheet.create({
        gradientBackground: {
            flex: 1,
        },
        screen: {
            flex: 1,
        },

        // Header
        header: {
            height: 56,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: theme.spacingMd,
            marginTop: theme.spacingSm,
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

        // Content
        content: {
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: theme.spacingXl,
            paddingBottom: 60,
        },
        illustrationContainer: {
            marginBottom: theme.spacingLg,
            alignItems: "center",
            justifyContent: "center",
        },
        instructionText: {
            color: theme.textPrimary,
            fontFamily: theme.medium,
            fontSize: theme.fontMd,
            textAlign: "center",
            lineHeight: 22,
            marginBottom: 36,
            paddingHorizontal: theme.spacingMd,
        },

        // Camera button
        cameraBtn: {
            width: 140,
            height: 140,
            borderRadius: theme.radiusFull,
            backgroundColor: theme.accentPrimary,
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            shadowColor: theme.accentPrimary,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.35,
            shadowRadius: 14,
            elevation: 8,
        },
        pressedCamera: {
            opacity: 0.9,
            transform: [{ scale: 0.97 }],
        },
        cameraBtnText: {
            color: theme.textOnImage,
            fontFamily: theme.semiBold,
            fontSize: theme.fontSm,
        },

        // "or"
        orText: {
            color: theme.textSecondary,
            fontFamily: theme.regular,
            fontSize: theme.fontSm,
            marginVertical: theme.spacingMd,
        },

        // Gallery button
        galleryBtn: {
            width: "100%",
            height: 50,
            backgroundColor: theme.bgCard,
            borderRadius: theme.radiusFull,
            borderWidth: 1,
            borderColor: theme.borderColor,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: theme.overlayDark,
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 6,
            elevation: 2,
        },
        pressedGallery: {
            opacity: 0.75,
        },
        galleryBtnText: {
            color: theme.textPrimary,
            fontFamily: theme.semiBold,
            fontSize: theme.fontMd,
        },
    });

    