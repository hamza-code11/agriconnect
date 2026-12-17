import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useSellCrops } from "@/hooks/useSellCrops";
import { createMySellCropsStyles } from "./my-sell-crops.styles";

type FilterType = "all" | "open" | "sold" | "closed";

export default function MySellCropsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMySellCropsStyles(theme), [theme]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");

  const { crops, isLoading, refetch } = useSellCrops();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  // 🔥 Filtered crops based on tab
  const filteredCrops = useMemo(() => {
    if (filter === "all") return crops;
    return crops.filter((c: any) => c.status === filter);
  }, [crops, filter]);

  // Counts for tabs
  const openCount = crops.filter((c: any) => c.status === "open").length;
  const soldCount = crops.filter((c: any) => c.status === "sold").length;
  const closedCount = crops.filter((c: any) => c.status === "closed").length;

  const getStatusStyle = (status: string) => {
    if (status === "open") return { bg: theme.successLight, text: theme.success };
    if (status === "sold") return { bg: theme.warningLight, text: theme.warning };
    return { bg: theme.dangerLight, text: theme.danger };
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  const TABS: { key: FilterType; label: string; count: number }[] = [
    { key: "all", label: "All", count: crops.length },
    { key: "open", label: "Open", count: openCount },
    { key: "sold", label: "Sold", count: soldCount },
    { key: "closed", label: "Closed", count: closedCount },
  ];

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Listed Crops</Text>
        <View style={styles.headerSide} />
      </View>

      {/* 🔥 Filter Tabs */}
      <View
        style={{
          flexDirection: "row",
          gap: 8,
          paddingHorizontal: theme.spacingMd,
          paddingVertical: theme.spacingSm,
        }}
      >
        {TABS.map((tab) => {
          const isActive = filter === tab.key;
          return (
            <Pressable
              key={tab.key}
              style={{
                flex: 1,
                paddingVertical: 8,
                borderRadius: theme.radiusFull,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1,
                borderColor: isActive ? theme.accentPrimary : theme.borderColor,
                backgroundColor: isActive ? theme.accentPrimary : theme.bgCard,
              }}
              onPress={() => setFilter(tab.key)}
            >
              <Text
                style={{
                  color: isActive ? "#FFFFFF" : theme.textSecondary,
                  fontFamily: isActive ? theme.bold : theme.medium,
                  fontSize: 12,
                }}
              >
                {tab.label} ({tab.count})
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={filteredCrops}
        keyExtractor={(item: any) => item.id.toString()}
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
        renderItem={({ item }: any) => {
          const statusStyle = getStatusStyle(item.status);
          const statusLabel =
            item.status === "open" ? "Open" : item.status === "sold" ? "Sold" : "Closed";

          return (
            <Pressable
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
              onPress={() => router.push(`/(farmer)/sell-crop-details?id=${item.id}` as never)}
            >
              <View style={styles.cardRow}>
                <View style={styles.imageContainer}>
                  <AppImage
                    src={item.image}
                    style={styles.cardImage}
                    fallbackText={item.crop_name?.charAt(0) || "?"}
                  />
                </View>

                <View style={styles.detailsCol}>
                  <View style={styles.topRow}>
                    <Text style={styles.cropName} numberOfLines={1}>
                      {item.crop_name}
                    </Text>

                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                      <View
                        style={[
                          styles.statusBadge,
                          { backgroundColor: statusStyle.bg },
                        ]}
                      >
                        <Text style={[styles.statusText, { color: statusStyle.text }]}>
                          {statusLabel}
                        </Text>
                      </View>
                      <Pressable
                        hitSlop={10}
                        onPress={(e) => {
                          e.stopPropagation();
                          router.push(`/(farmer)/edit-sell-crop?id=${item.id}` as never);
                        }}
                      >
                        <Ionicons name="pencil" size={16} color={theme.accentPrimary} />
                      </Pressable>
                    </View>
                  </View>

                  <View style={styles.infoRow}>
                    <Ionicons name="leaf-outline" size={12} color={theme.textSecondary} />
                    <Text style={styles.infoText}>{item.crop_type}</Text>
                  </View>

                  <View style={styles.infoRow}>
                    <Ionicons name="scale-outline" size={12} color={theme.textSecondary} />
                    <Text style={styles.infoText}>{item.quantity}</Text>
                  </View>

                  <View style={styles.priceRow}>
                    <Text style={styles.priceText}>
                      PKR {Number(item.expected_price).toLocaleString()}
                    </Text>
                    <Text style={styles.priceUnit}>/ Maund</Text>
                  </View>
                </View>
              </View>

              <View style={styles.cardFooter}>
                <Text style={styles.postedOn}>{item.created_at}</Text>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  {/* Orders count badge */}
                  {item.orders_count && item.orders_count > 0 ? (
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 4,
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: theme.radiusFull,
                        backgroundColor: theme.accentUltraLight,
                      }}
                    >
                      <Ionicons name="cart-outline" size={12} color={theme.accentPrimary} />
                      <Text
                        style={{
                          color: theme.accentPrimary,
                          fontFamily: theme.bold,
                          fontSize: 11,
                        }}
                      >
                        {item.orders_count} {item.orders_count === 1 ? "order" : "orders"}
                      </Text>
                    </View>
                  ) : (
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 4,
                        paddingHorizontal: 8,
                        paddingVertical: 4,
                        borderRadius: theme.radiusFull,
                        backgroundColor: theme.bgSecondary,
                      }}
                    >
                      <Ionicons name="cart-outline" size={12} color={theme.textMuted} />
                      <Text
                        style={{
                          color: theme.textMuted,
                          fontFamily: theme.medium,
                          fontSize: 11,
                        }}
                      >
                        No orders
                      </Text>
                    </View>
                  )}

                  {item.negotiable && (
                    <View style={styles.offerCountBadge}>
                      <Ionicons name="pricetags-outline" size={12} color={theme.accentPrimary} />
                      <Text style={styles.offerCountText}>Negotiable</Text>
                    </View>
                  )}
                  <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
                </View>
              </View>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="leaf-outline" size={30} color={theme.accentPrimary} />
            </View>
            <Text style={styles.emptyTitle}>
              {filter === "all"
                ? "No crops listed yet"
                : `No ${filter} crops`}
            </Text>
            <Text style={styles.emptyText}>
              {filter === "all"
                ? "List your crop for sale to receive offers from buyers."
                : `You don't have any ${filter} crops right now.`}
            </Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => router.push("/(farmer)/add-sell-crop" as never)}
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>List New Crop</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

