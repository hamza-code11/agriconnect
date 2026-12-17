// src/features/buyer/purchases/my-purchases.tsx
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
import { useBuyerOffers } from "@/hooks/useSellCrops";
import type { BuyerOffer } from "@/types/sell-crop";
import { createMyPurchasesStyles } from "./my-purchases.styles";

type FilterType = "all" | "pending" | "accepted" | "rejected";

export default function MyPurchasesScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyPurchasesStyles(theme), [theme]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const statusParam = filter === "all" ? undefined : filter;
  const { offers, isLoading, refetch } = useBuyerOffers(statusParam);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setIsRefreshing(false);
  };

  const pendingCount = offers.filter((o) => o.status === "pending").length;
  const acceptedCount = offers.filter((o) => o.status === "accepted").length;
  const rejectedCount = offers.filter((o) => o.status === "rejected").length;

  const renderOfferCard = ({ item }: { item: BuyerOffer }) => {
    const isOffer = item.type === "offer";
    const status = item.status;

    let statusBg = theme.warningLight;
    let statusColor = theme.warning;
    let statusLabel = "Pending";
    let statusIcon: keyof typeof Ionicons.glyphMap = "time-outline";

    if (status === "accepted") {
      statusBg = theme.successLight;
      statusColor = theme.success;
      statusLabel = "Accepted";
      statusIcon = "checkmark-circle-outline";
    } else if (status === "rejected") {
      statusBg = theme.dangerLight;
      statusColor = theme.danger;
      statusLabel = "Rejected";
      statusIcon = "close-circle-outline";
    }

    return (
      <Pressable
        style={styles.card}
        onPress={() =>
          router.push(`/(buyer)/crop-detail?id=${item.sell_crop.id}` as never)
        }
      >
        {/* Header: crop image + info */}
        <View style={styles.cardHeader}>
          <AppImage
            src={item.sell_crop.image}
            style={styles.cropImage}
            fallbackText={item.sell_crop.crop_name?.charAt(0) || "?"}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.cropName} numberOfLines={1}>
              {item.sell_crop.crop_name}
            </Text>
            <Text style={styles.cropType}>{item.sell_crop.crop_type}</Text>
          </View>
          {/* Type badge */}
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: theme.radiusFull,
              backgroundColor: isOffer ? theme.warning + "20" : theme.accentUltraLight,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontFamily: theme.bold,
                textTransform: "uppercase",
                color: isOffer ? theme.warning : theme.accentPrimary,
              }}
            >
              {isOffer ? "Offer" : "Purchase"}
            </Text>
          </View>
        </View>

        {/* Requested quantity + price */}
        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="scale-outline" size={14} color={theme.textMuted} />
            <Text style={styles.detailText}>
              Requested: {item.requested_quantity}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="cash-outline" size={14} color={theme.textMuted} />
            <Text style={styles.detailText}>
              {isOffer
                ? `Your price: PKR ${Number(item.offered_price).toLocaleString()}`
                : `Listed: PKR ${Number(item.sell_crop.expected_price).toLocaleString()}`}
            </Text>
          </View>
        </View>

        {/* Message */}
        {item.message && (
          <Text style={styles.messageText}>"{item.message}"</Text>
        )}

        {/* 👇 Farmer strip — clickable → farmer profile */}
        <Pressable
          style={styles.farmerRow}
          onPress={(e) => {
            e.stopPropagation();
            router.push(`/(buyer)/farmer-profile?id=${item.farmer.id}` as never);
          }}
        >
          <AppImage
            src={item.farmer.avatar}
            style={styles.farmerAvatar}
            fallbackText={item.farmer.name?.charAt(0) || "?"}
          />
          <View style={{ flex: 1 }}>
            <Text style={styles.farmerLabel}>Sold by</Text>
            <Text style={styles.farmerName} numberOfLines={1}>
              {item.farmer.name}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
        </Pressable>

        {/* Footer: date + status */}
        <View style={styles.cardFooter}>
          <Text style={styles.dateText}>{item.created_at}</Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 4,
              paddingHorizontal: 10,
              paddingVertical: 4,
              borderRadius: theme.radiusFull,
              backgroundColor: statusBg,
            }}
          >
            <Ionicons name={statusIcon} size={12} color={statusColor} />
            <Text
              style={{
                color: statusColor,
                fontFamily: theme.bold,
                fontSize: 10,
                textTransform: "uppercase",
              }}
            >
              {statusLabel}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Purchases</Text>
      </View>

      {/* Filter tabs */}
      <View style={styles.filterRow}>
        {[
          { key: "all", label: `All` },
          { key: "pending", label: `Pending (${pendingCount})` },
          { key: "accepted", label: `Accepted (${acceptedCount})` },
          { key: "rejected", label: `Rejected (${rejectedCount})` },
        ].map((tab) => (
          <Pressable
            key={tab.key}
            style={[
              styles.filterTab,
              filter === tab.key && styles.filterTabActive,
            ]}
            onPress={() => setFilter(tab.key as FilterType)}
          >
            <Text
              style={[
                styles.filterTabText,
                filter === tab.key && styles.filterTabTextActive,
              ]}
              numberOfLines={1}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={offers}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderOfferCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            colors={[theme.accentPrimary]}
            tintColor={theme.accentPrimary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={60} color={theme.textMuted} />
            <Text style={styles.emptyText}>
              {filter === "all"
                ? "You haven't made any purchases yet.\nBrowse crops to get started!"
                : `No ${filter} purchases yet.`}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
