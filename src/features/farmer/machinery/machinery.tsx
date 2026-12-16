import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Linking,
  Pressable,
  RefreshControl,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicMachineries } from "@/hooks/usePublicMachineries";
import { createMachineryStyles } from "./machinery.styles";

export default function MachineryScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMachineryStyles(theme), [theme]);

  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { machineries, isLoading, refetch } = usePublicMachineries();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  const handleCall = (phone: string) => {
    const cleanPhone = phone.replace(/\s+/g, "");
    Linking.openURL(`tel:${cleanPhone}`);
  };

  const handleMsg = (phone: string) => {
    const cleanPhone = phone.replace(/\s+/g, "");
    Linking.openURL(`sms:${cleanPhone}`);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  const filteredMachinery = useMemo(() => {
    if (!searchQuery.trim()) return machineries;
    const query = searchQuery.toLowerCase().trim();
    return machineries.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query)
    );
  }, [machineries, searchQuery]);

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Farm Machinery</Text>

        {/* 👇 My Bookings Button */}
        <Pressable
          style={styles.headerSide}
          onPress={() => router.push("/(farmer)/my-bookings" as never)}
          hitSlop={8}
        >
          <Ionicons name="calendar-outline" size={22} color={theme.accentPrimary} />
        </Pressable>
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or location..."
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery("")} hitSlop={8}>
            <Ionicons name="close-circle" size={20} color={theme.textMuted} />
          </Pressable>
        )}
      </View>

      <FlatList
        data={filteredMachinery}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[theme.accentPrimary]}
            tintColor={theme.accentPrimary}
          />
        }
        ListEmptyComponent={() => (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {searchQuery
                ? `No machinery found matching "${searchQuery}"`
                : "No machinery available yet."}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push(`/(farmer)/machinery-details?id=${item.id}` as never)}
          >
            <View style={styles.cardRow}>
              <View style={styles.imageContainer}>
                <AppImage
                  src={item.image}
                  style={styles.cardImage}
                  fallbackText={item.name.charAt(0)}
                />
              </View>

              <View style={styles.detailsCol}>
                <View style={styles.topRow}>
                  <Text style={styles.machineName}>{item.name}</Text>
                </View>

                <View style={styles.locationRow}>
                  <Ionicons name="location-outline" size={12} color={theme.textSecondary} />
                  <Text style={styles.locationText}>{item.location}</Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>PKR {Number(item.price_per_day).toLocaleString()}</Text>
                  <Text style={styles.priceUnit}>/ day</Text>
                </View>
              </View>
            </View>

            <View style={styles.ownerRow}>
              <View style={styles.ownerInfo}>
                <AppImage
                  src={item.owner?.avatar}
                  style={styles.ownerAvatar}
                  fallbackText={item.owner?.name?.charAt(0) || "?"}
                />
                <Text style={styles.ownerName}>{item.owner?.name || "Unknown"}</Text>
              </View>

              <View style={styles.actionBtns}>
                <Pressable
                  style={styles.iconBtn}
                  onPress={() => handleMsg(item.owner?.phone || "")}
                >
                  <Ionicons name="chatbubble-outline" size={16} color={theme.textPrimary} />
                </Pressable>

                <Pressable
                  style={styles.iconBtn}
                  onPress={() => handleCall(item.owner?.phone || "")}
                >
                  <Ionicons name="call-outline" size={16} color={theme.accentPrimary} />
                </Pressable>
              </View>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}
