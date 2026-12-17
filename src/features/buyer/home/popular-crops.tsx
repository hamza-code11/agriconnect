// src/features/buyer/home/popular-crops.tsx
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";

type PopularCrop = {
  id: string;
  name: string;
  count: number;
};

export default function PopularCrops() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { crops } = usePublicSellCrops();

  // Build crop-type categories from open listings only
  const popularCrops = useMemo<PopularCrop[]>(() => {
    const map = new Map<string, PopularCrop>();

    for (const c of crops) {
      if (c.status !== "open") continue;
      const type = (c.crop_type || "").trim();
      if (!type) continue;

      const key = type.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, {
          id: key,
          name: type,
          count: 1,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [crops]);

  const renderCropCard = ({ item }: { item: PopularCrop }) => (
    <Pressable
      style={styles.cardWrapper}
      onPress={() =>
        router.push(`/(buyer)/crop-list?type=${encodeURIComponent(item.name)}` as never)
      }
    >
      <Text style={styles.cropName} numberOfLines={2}>
        {item.name}
      </Text>
    </Pressable>
  );

  if (popularCrops.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Popular Crops</Text>
        <Pressable
          style={styles.viewAllBtn}
          onPress={() => router.push("/(buyer)/(tabs)/crops" as never)}
        >
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="arrow-forward" size={16} color={theme.accentPrimary} />
        </Pressable>
      </View>

      <FlatList
        data={popularCrops}
        keyExtractor={(item) => item.id}
        renderItem={renderCropCard}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingVertical: theme.spacingMd,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: theme.spacingMd,
      marginBottom: theme.spacingMd,
    },
    heading: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontLg,
    },
    viewAllBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    viewAllText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    listContent: {
      paddingHorizontal: theme.spacingMd,
      gap: theme.spacingSm,
    },
    cardWrapper: {
      paddingHorizontal: theme.spacingMd,
      paddingVertical: theme.spacingSm,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.bgCard,
      borderWidth: 1,
      borderColor: theme.borderColor,
      alignItems: "center",
      justifyContent: "center",
    },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
      textAlign: "center",
    },
  });
  