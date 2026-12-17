// src/features/buyer/crops/crop-list.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";
import { useBuyerOffers } from "@/hooks/useSellCrops";
import { createCropListStyles } from "./crop-list.styles";

type FilterType = "all" | "available" | "responded";

type RespondedInfo = {
  type: "purchase" | "offer";
  status: "pending" | "accepted" | "rejected";
};

export default function CropListScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropListStyles(theme), [theme]);
  const { type } = useLocalSearchParams<{ type?: string }>();
  const cropType = typeof type === "string" ? type : "";

  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");

  const { crops, isLoading, error, refetch } = usePublicSellCrops();
  const { offers: buyerOffers } = useBuyerOffers();

  // Map: sell_crop_id → latest offer info
  // buyerOffers is sorted latest-first (backend latest('id')),
  // so first occurrence per crop is the latest one — keep it, skip rest.
  const respondedMap = useMemo(() => {
    const map: Record<number, RespondedInfo> = {};
    buyerOffers.forEach((o) => {
      const cropId = o.sell_crop?.id;
      if (!cropId) return;
      if (map[cropId]) return; // already set — skip (latest already captured)
      map[cropId] = { type: o.type, status: o.status };
    });
    return map;
  }, [buyerOffers]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)/crops" as never);
  };

  const handleCardClick = (cropId: number) => {
    router.push(`/(buyer)/crop-detail?id=${cropId}` as never);
  };

  const handleFarmerClick = (farmerId: number) => {
    router.push(`/(buyer)/farmer-profile?id=${farmerId}` as never);
  };

  // Base list — cropType + search filter (before tab filter)
  const baseListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return crops
      .filter((c) => !cropType || (c.crop_type || "").toLowerCase() === cropType.toLowerCase())
      .filter((c) => {
        if (!q) return true;
        const farmerName = (c.farmer?.name || "").toLowerCase();
        return (
          c.crop_name.toLowerCase().includes(q) ||
          c.crop_type.toLowerCase().includes(q) ||
          farmerName.includes(q)
        );
      });
  }, [crops, cropType, searchQuery]);

  // Final list — apply tab filter
  const filteredListings = useMemo(() => {
    if (filter === "all") return baseListings;
    return baseListings.filter((c) => {
      const responded = !!respondedMap[c.id];
      return filter === "responded" ? responded : !responded;
    });
  }, [baseListings, filter, respondedMap]);

  // Counts (based on baseListings, not current tab)
  const totalCount = baseListings.length;
  const respondedCount = baseListings.filter((c) => !!respondedMap[c.id]).length;
  const availableCount = totalCount - respondedCount;

  const renderCropCard = ({ item }: { item: typeof crops[number] }) => {
    const responded = respondedMap[item.id];
    const isResponded = !!responded;

    let respondedBg = theme.warningLight;
    let respondedColor = theme.warning;
    let respondedLabel = responded?.type === "offer" ? "Offer Sent" : "Requested";
    let respondedIcon: keyof typeof Ionicons.glyphMap = "time";

    if (responded?.status === "accepted") {
      respondedBg = theme.successLight;
      respondedColor = theme.success;
      respondedLabel = responded.type === "offer" ? "Offer Accepted" : "Accepted";
      respondedIcon = "checkmark-circle";
    } else if (responded?.status === "rejected") {
      respondedBg = theme.dangerLight;
      respondedColor = theme.danger;
      respondedLabel = responded.type === "offer" ? "Offer Rejected" : "Rejected";
      respondedIcon = "close-circle";
    }

    return (
      <View style={styles.card}>
        {/* Tappable card body → crop detail */}
        <Pressable onPress={() => handleCardClick(item.id)}>
          <View style={styles.topRow}>
            <AppImage
              src={item.image}
              style={styles.cropImage}
              fallbackText={item.crop_name?.charAt(0) || "?"}
            />

            <View style={styles.cropInfo}>
              <Text style={styles.cropName} numberOfLines={2}>
                {item.crop_name}
              </Text>
              <Text style={styles.quantityText}>Qty: {item.quantity}</Text>

              <View style={styles.badgesRow}>
                {item.negotiable && (
                  <View style={styles.negotiableBadge}>
                    <Text style={styles.negotiableBadgeText}>Negotiable</Text>
                  </View>
                )}
                {isResponded && (
                  <View
                    style={[
                      styles.respondedBadge,
                      { backgroundColor: respondedBg },
                    ]}
                  >
                    <Ionicons name={respondedIcon} size={10} color={respondedColor} />
                    <Text style={[styles.respondedBadgeText, { color: respondedColor }]}>
                      {respondedLabel}
                    </Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.rightCol}>
              <View style={styles.priceContainer}>
                <Text style={styles.cropPrice}>
                  PKR {Number(item.expected_price).toLocaleString()}
                </Text>
              </View>
            </View>
          </View>
        </Pressable>

        {/* Farmer strip → farmer's profile */}
        {item.farmer && (
          <Pressable
            style={styles.farmerRow}
            onPress={() => handleFarmerClick(item.farmer!.id)}
          >
            <AppImage
              src={item.farmer.avatar}
              style={styles.farmerAvatar}
              fallbackText={item.farmer.name?.charAt(0) || "?"}
            />
            <Text style={styles.farmerName}>Sold by: {item.farmer.name}</Text>
            <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>{cropType || "Crops"} Listings</Text>
        <View style={styles.headerSide} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={`Search ${cropType || "crops"} or farmer...`}
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Filter tabs */}
      <View style={styles.tabsRow}>
        {[
          { key: "all", label: `All (${totalCount})` },
          { key: "available", label: `Not Applied (${availableCount})` },
          { key: "responded", label: `Applied (${respondedCount})` },
        ].map((tab) => {
          const isActive = filter === tab.key;
          return (
            <Pressable
              key={tab.key}
              style={[styles.tabBtn, isActive && styles.tabBtnActive]}
              onPress={() => setFilter(tab.key as FilterType)}
            >
              <Text
                style={[styles.tabBtnText, isActive && styles.tabBtnTextActive]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {isLoading ? (
        <View style={styles.centerFill}>
          <ActivityIndicator size="large" color={theme.accentPrimary} />
        </View>
      ) : error ? (
        <View style={styles.centerFill}>
          <Text style={styles.errorText}>Failed to load listings.</Text>
          <Pressable onPress={() => refetch()} style={styles.retryBtn}>
            <Text style={styles.retryBtnText}>Retry</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredListings}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderCropCard}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Ionicons name="leaf-outline" size={40} color={theme.textMuted} />
              <Text style={styles.emptyText}>
                {filter === "responded"
                  ? "You haven't applied to any listings yet."
                  : filter === "available"
                  ? "No unapplied listings."
                  : "No listings found."}
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}