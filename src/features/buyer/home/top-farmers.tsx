// src/features/buyer/home/top-farmers.tsx  (adjust path if different)
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import AppImage from "@/components/ui/app-image";
import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";

type FarmerItem = {
  id: number;
  name: string;
  phone: string;
  avatar: string | null;
  openListings: number;
};

export default function TopFarmers() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { crops } = usePublicSellCrops();

  // Build farmers from open sell-crop listings → top 3
  const topFarmers = useMemo<FarmerItem[]>(() => {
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

    return Array.from(map.values())
      .sort((a, b) => b.openListings - a.openListings)
      .slice(0, 3);
  }, [crops]);

  const renderFarmerItem = ({ item }: { item: FarmerItem }) => (
    <Pressable
      style={styles.farmerItem}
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
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="leaf-outline" size={12} color={theme.accentPrimary} />
          <Text style={styles.locationText}>
            {item.openListings} open listing{item.openListings !== 1 ? "s" : ""}
          </Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
      </View>
    </Pressable>
  );

  // Hide the whole section if no farmers with open listings
  if (topFarmers.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.mainCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.heading}>Top Farmers</Text>
          <Pressable
            style={styles.viewAllBtn}
            onPress={() => router.push("/(buyer)/all-farmers" as never)}
          >
            <Text style={styles.viewAllText}>View All</Text>
            <Ionicons name="arrow-forward" size={14} color={theme.accentPrimary} />
          </Pressable>
        </View>

        <FlatList
          data={topFarmers}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderFarmerItem}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </View>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      paddingHorizontal: theme.spacingMd,
      paddingBottom: theme.spacingMd,
    },
    mainCard: {
      backgroundColor: theme.bgCard,
      borderRadius: theme.radiusLg,
      paddingVertical: theme.spacingMd,
      borderWidth: 1,
      borderColor: theme.borderLight,
    },
    cardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: theme.spacingMd,
      marginBottom: theme.spacingMd,
    },
    heading: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontMd,
    },
    viewAllBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    viewAllText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontXs,
    },
    listContent: {
      paddingHorizontal: theme.spacingMd,
    },
    farmerItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: theme.spacingSm,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderLight,
    },
    imageContainer: {
      width: 48,
      height: 48,
      borderRadius: 24,
      marginRight: theme.spacingSm,
      position: "relative",
    },
    image: {
      width: "100%",
      height: "100%",
      borderRadius: 24,
    },
    infoContainer: {
      flex: 1,
    },
    name: {
      color: theme.textPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
      marginBottom: 2,
    },
    locationRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 2,
    },
    locationText: {
      color: theme.textSecondary,
      fontFamily: theme.regular,
      fontSize: theme.fontXs,
    },
    rightSection: {
      flexDirection: "row",
      alignItems: "center",
    },
  });
  