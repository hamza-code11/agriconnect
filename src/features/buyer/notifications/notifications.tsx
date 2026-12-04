import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createNotificationStyles } from "./notifications.styles";

// Buyer ke hisaab se notifications
const mockNotifications = [
  {
    id: "1",
    title: "New Crops Available",
    description: "Fresh Wheat from Ramesh Kumar is now available at PKR 2,200/qtl.",
    time: "5 min ago",
    icon: "notifications-outline",
  },
  {
    id: "2",
    title: "Order Confirmed",
    description: "Your order for 10qtl Rice has been confirmed by the farmer.",
    time: "30 min ago",
    icon: "notifications-outline",
  },
  {
    id: "3",
    title: "Offer Accepted",
    description: "Gurpreet Singh accepted your offered price for Cotton.",
    time: "2 hours ago",
    icon: "notifications-outline",
  },
  {
    id: "4",
    title: "Delivery Update",
    description: "Your Sugarcane order is out for delivery and will arrive today.",
    time: "Yesterday",
    icon: "notifications-outline",
  },
];

export default function BuyerNotificationsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createNotificationStyles(theme), [theme]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)" as never);
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color="#000000" />
        </Pressable>

        <View style={{ flexDirection: "row", alignItems: "center", flex: 1, justifyContent: "center", gap: 8 }}>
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

