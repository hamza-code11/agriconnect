// src/features/farmer/notifications/notifications.tsx
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createNotificationStyles } from "./notifications.styles";

//  Ab sab me "notifications-outline" (Bell) icon hai
const mockNotifications = [
    {
        id: "1",
        title: "New Offer Received",
        description: "Rashid Ali sent an offer for your labour request.",
        time: "5 min ago",
        icon: "notifications-outline",
    },
    {
        id: "2",
        title: "Booking Confirmed",
        description: "Your machinery booking has been confirmed.",
        time: "30 min ago",
        icon: "notifications-outline",
    },
    {
        id: "3",
        title: "Deal Update",
        description: "Al-Habib Arhti accepted your offer for wheat.",
        time: "2 hours ago",
        icon: "notifications-outline",
    },
    {
        id: "4",
        title: "AI Scan Saved",
        description: "Your crop scan result has been saved.",
        time: "Yesterday",
        icon: "notifications-outline",
    },
];

export default function NotificationsScreen() {
    const theme = useAppTheme();
    const styles = useMemo(() => createNotificationStyles(theme), [theme]);

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.replace("/(farmer)" as never);
    };

    return (
        <SafeAreaView style={styles.screen} edges={["top"]}>
            {/* Header */}
            <View style={styles.header}>
                <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
                    <Ionicons name="arrow-back" size={24} color="#000000" />
                </Pressable>
                
                {/*  Title ke saath ek chota sa Bell icon bhi laga diya */}
                <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'center', gap: 8 }}>
                    <Text style={styles.headerTitle}>Notifications</Text>
                </View>
                
                <View style={styles.headerSide} />
            </View>

            <FlatList
                data={mockNotifications}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View style={styles.notificationItem}>
                        {/* Icon Box */}
                        <View style={styles.iconBox}>
                            <Ionicons name={item.icon as any} size={22} color="#2E7D32" />
                        </View>

                        {/* Text Content */}
                        <View style={styles.textContainer}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.description}>{item.description}</Text>
                            <Text style={styles.time}>{item.time}</Text>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}