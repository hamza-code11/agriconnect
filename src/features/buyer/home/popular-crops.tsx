// src/features/buyer/home/popular-crops.tsx  (adjust path if different)
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import AppImage from "@/components/ui/app-image";
import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";
import { useCropNames } from "@/hooks/useCropNames";

type PopularCrop = {
  id: string;
  name: string;
  image: string | null;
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
        if (!existing.image && c.image) existing.image = c.image;
      } else {
        map.set(key, {
          id: key,
          name: type,
          image: c.image ?? null,
          count: 1,
        });
      }
    }

    // Sort by most listings first
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [crops]);

  const renderCropCard = ({ item }: { item: PopularCrop }) => (
    <Pressable
      style={styles.cardWrapper}
      onPress={() =>
        router.push(`/(buyer)/crop-list?type=${encodeURIComponent(item.name)}` as never)
      }
    >
      <View style={styles.imageContainer}>
        <AppImage
          src={item.image}
          style={styles.image}
          fallbackText={item.name?.charAt(0) || "?"}
        />
      </View>
      <Text style={styles.cropName} numberOfLines={1}>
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
      gap: theme.spacingLg,
    },
    cardWrapper: {
      alignItems: "center",
      width: 80,
    },
    imageContainer: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: theme.bgSecondary,
      marginBottom: theme.spacingSm,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 4,
      borderWidth: 2,
      borderColor: theme.bgCard,
    },
    image: {
      width: "100%",
      height: "100%",
      borderRadius: 40,
    },
    cropName: {
      color: theme.textPrimary,
      fontFamily: theme.semiBold,
      fontSize: theme.fontSm,
      textAlign: "center",
    },
  });
