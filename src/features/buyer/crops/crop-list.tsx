// src/features/buyer/crops/crop-list.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";
import { createCropListStyles } from "./crop-list.styles";

export default function CropListScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropListStyles(theme), [theme]);
  const { type } = useLocalSearchParams<{ type?: string }>();
  const cropType = typeof type === "string" ? type : "";

  const [searchQuery, setSearchQuery] = useState("");

  const { crops, isLoading, error, refetch } = usePublicSellCrops();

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

  // Filter by crop_type (case-insensitive) then by search
  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return crops
      .filter((c) =>
        !cropType || (c.crop_type || "").toLowerCase() === cropType.toLowerCase()
      )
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

  const renderCropCard = ({ item }: { item: typeof crops[number] }) => (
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
            {item.negotiable && (
              <View
                style={{
                  alignSelf: "flex-start",
                  marginTop: 4,
                  paddingHorizontal: 6,
                  paddingVertical: 2,
                  borderRadius: 6,
                  backgroundColor: theme.successLight,
                }}
              >
                <Text style={{ fontSize: 10, color: theme.success, fontFamily: theme.semiBold }}>
                  Negotiable
                </Text>
              </View>
            )}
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

      {/* Farmer strip → farmer's all listings */}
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

      {isLoading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.accentPrimary} />
        </View>
      ) : error ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 12 }}>
          <Text style={{ color: theme.textSecondary }}>Failed to load listings.</Text>
          <Pressable onPress={() => refetch()}>
            <Text style={{ color: theme.accentPrimary, fontFamily: theme.bold }}>Retry</Text>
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
            <View style={{ alignItems: "center", marginTop: 40 }}>
              <Text style={{ color: theme.textSecondary }}>No listings found.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
