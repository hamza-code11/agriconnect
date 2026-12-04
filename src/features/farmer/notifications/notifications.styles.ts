// src/features/farmer/notifications/notifications.styles.ts
import { StyleSheet } from "react-native";
import type { Theme } from "@/constants/theme";

export const createNotificationStyles = (theme: Theme) =>
    StyleSheet.create({
        screen: {
            flex: 1,
            backgroundColor: "#FFFFFF", // Exact white background from image
        },
        header: {
            height: 56,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 20,
        },
        headerSide: {
            width: 40,
            height: 40,
            alignItems: "center",
            justifyContent: "center",
        },
        headerTitle: {
            flex: 1,
            color: "#000000",
            fontFamily: theme.bold,
            fontSize: 20,
            textAlign: "center",
        },
        listContent: {
            paddingHorizontal: 20,
            paddingTop: 10,
            paddingBottom: 40,
        },
        notificationItem: {
            flexDirection: "row",
            alignItems: "flex-start",
            paddingVertical: 16,
            borderBottomWidth: 1,
            borderBottomColor: "#F0F0F0", // Light divider line
        },
        iconBox: {
            width: 44,
            height: 44,
            borderRadius: 12,
            backgroundColor: "#E8F5E9", // Light green background
            alignItems: "center",
            justifyContent: "center",
            marginRight: 14,
        },
        textContainer: {
            flex: 1,
        },
        title: {
            color: "#000000",
            fontFamily: theme.bold,
            fontSize: 15,
            marginBottom: 4,
        },
        description: {
            color: "#555555",
            fontFamily: theme.regular,
            fontSize: 14,
            lineHeight: 20,
            marginBottom: 6,
        },
        time: {
            color: "#999999",
            fontFamily: theme.regular,
            fontSize: 12,
        },
    });
    