// src/features/buyer/farmers/all-farmers.tsx
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";
import { createAllFarmersStyles } from "./all-farmers.styles";

type FarmerItem = {
  id: number;
  name: string;
  phone: string;
  avatar: string | null;
  openListings: number;
};

export default function AllFarmersScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAllFarmersStyles(theme), [theme]);
  const [searchQuery, setSearchQuery] = useState("");

  const { crops, isLoading, error, refetch } = usePublicSellCrops();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)" as never);
  };

  // Build farmers from open sell-crop listings only
  const farmers = useMemo<FarmerItem[]>(() => {
    const map = new Map<number, FarmerItem>();

    for (const c of crops) {
      if (c.status !== "open") continue;
      if (!c.farmer) continue;

      const f = c.farmer;
      const existing = map.get(f.id);
      if (existing) {
        existing.openListings += 1;
      } else {
        map.set(f.id, {
          id: f.id,
          name: f.name,
          phone: f.phone,
          avatar: f.avatar,
          openListings: 1,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => b.openListings - a.openListings);
  }, [crops]);

  const filteredFarmers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return farmers;
    return farmers.filter(
      (f) => f.name.toLowerCase().includes(q) || (f.phone || "").includes(q)
    );
  }, [farmers, searchQuery]);

  const renderFarmerCard = ({ item }: { item: FarmerItem }) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/(buyer)/farmer-profile?id=${item.id}` as never)}
    >
      <View style={styles.imageContainer}>
        <AppImage
          src={item.avatar}
          style={styles.image}
          fallbackText={item.name?.charAt(0) || "?"}
        />
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="leaf-outline" size={14} color={theme.accentPrimary} />
          <Text style={styles.locationText}>
            {item.openListings} open listing{item.openListings !== 1 ? "s" : ""}
          </Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={theme.textMuted} style={styles.arrowIcon} />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>All Farmers</Text>
        <View style={styles.headerSide} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or phone..."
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
          <Text style={{ color: theme.textSecondary }}>Failed to load farmers.</Text>
          <Pressable onPress={() => refetch()}>
            <Text style={{ color: theme.accentPrimary, fontFamily: theme.bold }}>Retry</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredFarmers}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderFarmerCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={48} color={theme.textMuted} />
              <Text style={styles.emptyText}>
                {searchQuery
                  ? "No farmers match your search."
                  : "No farmers with open listings yet."}
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
