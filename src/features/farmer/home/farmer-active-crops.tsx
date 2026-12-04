import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useMemo } from "react";
import {
  FlatList,
  Image,
  type ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

type Crop = {
  id: string;
  name: string;
  acres: number;
  stage: string;
  progress: number; // 0 - 100
  harvest: string;
  image: ImageSourcePropType;
};

const CROPS: Crop[] = [
  {
    id: "wheat",
    name: "Wheat",
    acres: 2,
    stage: "Flowering",
    progress: 75,
    harvest: "Apr 20, 2026",
    image: {
      uri: "https://images.unsplash.com/photo-1429081104093-c268ecee4b9a?w=600&q=80&auto=format&fit=crop",
    },
  },
  {
    id: "rice",
    name: "Rice",
    acres: 5,
    stage: "Grain Fill",
    progress: 60,
    harvest: "Apr 25, 2026",
    image: {
      uri: "https://images.unsplash.com/photo-1678078475682-1f515f5eeee8?w=600&q=80&auto=format&fit=crop",
    },
  },
  {
    id: "cotton",
    name: "Cotton",
    acres: 3,
    stage: "Boll",
    progress: 80,
    harvest: "Apr 28, 2026",
    image: {
      uri: "https://images.unsplash.com/photo-1633527992904-53f86f81a23a?w=600&q=80&auto=format&fit=crop",
    },
  },
  {
    id: "sugarcane",
    name: "Sugarcane",
    acres: 4,
    stage: "Tillering",
    progress: 45,
    harvest: "Nov 15, 2026",
    image: {
      uri: "https://images.unsplash.com/photo-1719424668314-a0def541377b?w=600&q=80&auto=format&fit=crop",
    },
  },
  {
    id: "maize",
    name: "Maize",
    acres: 3,
    stage: "Silking",
    progress: 55,
    harvest: "Jun 10, 2026",
    image: {
      uri: "https://images.unsplash.com/photo-1635756381838-9a6a25bba99b?w=600&q=80&auto=format&fit=crop",
    },
  },
];

export default function FarmerActiveCrops() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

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
          onPress={() => router.push("/(farmer)/crops" as never)}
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

      <FlatList
        data={CROPS}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <CropCard crop={item} theme={theme} />}
      />
    </View>
  );
}

function CropCard({ crop, theme }: { crop: Crop; theme: Theme }) {
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() =>
        router.push({
          pathname: "/(farmer)/crop-details",
          params: { id: crop.id },
        } as never)
      }
    >
      {/* ImageBackground ko View + Image se replace kiya gaya hai */}
      <View style={styles.cardImageContainer}>
        <Image source={crop.image} style={styles.imageAbsolute} />
        <LinearGradient
          colors={[`${theme.overlayDark}00`, `${theme.overlayDark}CC`]}
          style={styles.cardOverlay}
        >
          <Text style={styles.cropName}>{crop.name}</Text>
          <Text style={styles.cropMeta} numberOfLines={1}>
            {crop.acres} Acres • {crop.stage}
          </Text>

          <View style={styles.progressRow}>
            <View style={styles.progressTrack}>
              <LinearGradient
                colors={[theme.accentPrimaryLight, theme.accentSecondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressFill, { width: `${crop.progress}%` }]}
              />
            </View>
            <Text style={styles.progressText}>{crop.progress}%</Text>
          </View>

          <View style={styles.harvestPill}>
            <Ionicons
              name="calendar-outline"
              size={12}
              color={theme.textOnImage}
            />
            <Text style={styles.harvestText}>{crop.harvest}</Text>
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
    card: {
      width: 160,
      height: 150,
      borderRadius: theme.radiusMd,
      overflow: "hidden",
    },
    // --- Naye Styles Image ke liye ---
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
    progressRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacingSm - 2,
    },
    progressTrack: {
      flex: 1,
      height: 6,
      borderRadius: theme.radiusFull,
      backgroundColor: `${theme.textOnImage}33`,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      borderRadius: theme.radiusFull,
    },
    progressText: {
      color: theme.textOnImage,
      fontFamily: theme.bold,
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