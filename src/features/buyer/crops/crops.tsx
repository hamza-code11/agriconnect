// src/features/buyer/crops/crops.tsx
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";
import { createCropsStyles } from "./crops.styles";

type Category = {
  id: string;
  name: string;
  availableCount: number;
};

export default function CropsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropsStyles(theme), [theme]);
  const [searchQuery, setSearchQuery] = useState("");

  const { crops, isLoading, error, refetch } = usePublicSellCrops();

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)" as never);
  };

  const categories = useMemo<Category[]>(() => {
    const map = new Map<string, Category>();
    for (const c of crops) {
      const key = (c.crop_type || "").trim();
      if (!key) continue;
      const existing = map.get(key);
      if (existing) {
        existing.availableCount += 1;
      } else {
        map.set(key, {
          id: key.toLowerCase(),
          name: key,
          availableCount: 1,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.availableCount - a.availableCount);
  }, [crops]);

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderCategoryCard = ({ item }: { item: Category }) => (
    <Pressable
      style={({ pressed }) => [
        styles.categoryCard,
        pressed && styles.categoryCardPressed,
      ]}
      onPress={() =>
        router.push(`/(buyer)/crop-list?type=${encodeURIComponent(item.name)}` as never)
      }
    >
      {/* Left accent bar */}
      <View style={styles.accentBar} />

      {/* Content */}
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <View style={styles.iconBadge}>
            <Ionicons name="leaf" size={20} color={theme.accentPrimary} />
          </View>
          <Text style={styles.categoryName} numberOfLines={1}>
            {item.name}
          </Text>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.countBadge}>
            <Text style={styles.countNumber}>{item.availableCount}</Text>
            <Text style={styles.countLabel}>
              {item.availableCount === 1 ? "listing" : "listings"}
            </Text>
          </View>

          <View style={styles.viewBtn}>
            <Text style={styles.viewBtnText}>View All</Text>
            <Ionicons name="arrow-forward" size={13} color={theme.accentPrimary} />
          </View>
        </View>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Browse Crops</Text>
        <View style={styles.headerSide} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search crops (e.g. Rice)..."
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {isLoading ? (
        <View style={styles.centerFill}>
          <ActivityIndicator size="large" color={theme.accentPrimary} />
        </View>
      ) : error ? (
        <View style={styles.centerFill}>
          <Text style={{ color: theme.textSecondary }}>Failed to load crops.</Text>
          <Pressable onPress={() => refetch()}>
            <Text style={{ color: theme.accentPrimary, fontFamily: theme.bold }}>
              Retry
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredCategories}
          keyExtractor={(item) => item.id}
          renderItem={renderCategoryCard}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="leaf-outline" size={48} color={theme.textMuted} />
              <Text style={styles.emptyText}>No crops found.</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
