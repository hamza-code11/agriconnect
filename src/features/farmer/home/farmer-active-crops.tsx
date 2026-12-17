// src/features/farmer/home/farmer-active-crops.tsx
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useMemo } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AppImage from "@/components/ui/app-image";
import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";
import { useSellCrops } from "@/hooks/useSellCrops";

export default function FarmerActiveCrops() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { crops, isLoading } = useSellCrops();

  // Only open listings
  const openCrops = useMemo(
    () => crops.filter((c) => c.status === "open"),
    [crops]
  );

  // Hide section if no open crops
  if (!isLoading && openCrops.length === 0) return null;

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={styles.iconCircle}>
            <Ionicons name="leaf" size={16} color={theme.accentPrimary} />
          </View>
          <Text style={styles.title}>My Active Crops</Text>
        </View>

        <Pressable
          style={({ pressed }) => [styles.seeAll, pressed && styles.pressed]}
          onPress={() => router.push("/(farmer)/my-sell-crops" as never)}
          hitSlop={8}
        >
          <Text style={styles.seeAllText}>See All</Text>
          <Ionicons
            name="arrow-forward"
            size={14}
            color={theme.accentPrimary}
          />
        </Pressable>
      </View>

      {isLoading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator color={theme.accentPrimary} />
        </View>
      ) : (
        <FlatList
          data={openCrops}
          keyExtractor={(item) => String(item.id)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <CropCard crop={item} theme={theme} />}
        />
      )}
    </View>
  );
}

function CropCard({ crop, theme }: { crop: any; theme: Theme }) {
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() =>
        router.push(`/(farmer)/sell-crop-details?id=${crop.id}` as never)
      }
    >
      <View style={styles.cardImageContainer}>
        <AppImage
          src={crop.image}
          style={styles.imageAbsolute}
          fallbackText={crop.crop_name?.charAt(0) || "?"}
        />
        <LinearGradient
          colors={[`${theme.overlayDark}00`, `${theme.overlayDark}CC`]}
          style={styles.cardOverlay}
        >
          <Text style={styles.cropName} numberOfLines={1}>
            {crop.crop_name}
          </Text>
          <Text style={styles.cropMeta} numberOfLines={1}>
            {crop.quantity}
          </Text>

          <View style={styles.harvestPill}>
            <Ionicons
              name="cash-outline"
              size={12}
              color={theme.textOnImage}
            />
            <Text style={styles.harvestText}>
              PKR {Number(crop.expected_price).toLocaleString()}
            </Text>
          </View>
        </LinearGradient>
      </View>
    </Pressable>
  );
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    section: {
      gap: theme.spacingSm + 2,
      marginTop: theme.spacingLg,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: theme.spacingMd,
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm,
    },
    iconCircle: {
      width: 28,
      height: 28,
      borderRadius: theme.radiusFull,
      backgroundColor: theme.accentUltraLight,
      alignItems: "center",
      justifyContent: "center",
    },
    title: {
      color: theme.textPrimary,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd + 1,
    },
    seeAll: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingXs,
    },
    seeAllText: {
      color: theme.accentPrimary,
      fontFamily: theme.bold,
      fontSize: theme.fontSm,
    },
    pressed: {
      opacity: 0.7,
    },
    list: {
      gap: theme.spacingSm + 2,
      paddingHorizontal: theme.spacingMd,
    },
    loadingBox: {
      height: 150,
      alignItems: "center",
      justifyContent: "center",
    },
    card: {
      width: 160,
      height: 150,
      borderRadius: theme.radiusMd,
      overflow: "hidden",
    },
    cardImageContainer: {
      flex: 1,
    },
    imageAbsolute: {
      ...StyleSheet.absoluteFill,
      width: "100%",
      height: "100%",
    },
    cardOverlay: {
      flex: 1,
      justifyContent: "flex-end",
      padding: theme.spacingSm,
      gap: 3,
    },
    cropName: {
      color: theme.textOnImage,
      fontFamily: theme.extraBold,
      fontSize: theme.fontMd,
    },
    cropMeta: {
      color: theme.textOnImage,
      fontFamily: theme.medium,
      fontSize: theme.fontXs,
    },
    harvestPill: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingXs,
      paddingHorizontal: theme.spacingSm - 2,
      paddingVertical: 2,
      borderRadius: theme.radiusSm,
      backgroundColor: `${theme.overlayDark}66`,
    },
    harvestText: {
      color: theme.textOnImage,
      fontFamily: theme.semiBold,
      fontSize: theme.fontXs,
    },
  });
  