import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

// Mock Data
const POPULAR_CROPS = [
  {
    id: "1",
    name: "Wheat",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "2",
    name: "Rice",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "3",
    name: "Cotton",
    image: "https://images.unsplash.com/photo-1596290027316-3c1a0e3d4c1e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "4",
    name: "Sugarcane",
    image: "https://images.unsplash.com/photo-1594322800752-89e0efcc5c6f?q=80&w=400&auto=format&fit=crop",
  },
];

export default function PopularCrops() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const renderCropCard = ({ item }: { item: typeof POPULAR_CROPS[0] }) => (
    <Pressable
      style={styles.cardWrapper}
      onPress={() => router.push(`/(buyer)/crop-details?id=${item.id}` as never)}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
      </View>
      <Text style={styles.cropName} numberOfLines={1}>
        {item.name}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Header with View All */}
      <View style={styles.header}>
        <Text style={styles.heading}>Popular Crops</Text>
        <Pressable
          style={styles.viewAllBtn}
          onPress={() => router.push("/(buyer)/(tabs)/market" as never)}
        >
          <Text style={styles.viewAllText}>View All</Text>
          <Ionicons name="arrow-forward" size={16} color={theme.accentPrimary} />
        </Pressable>
      </View>

      {/* Horizontal Scroll List */}
      <FlatList
        data={POPULAR_CROPS}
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
      gap: theme.spacingLg, // Cards ke darmiyan zyada space
    },
    // Naya Modern Card Design
    cardWrapper: {
      alignItems: "center",
      width: 80, // Card ki width
    },
    imageContainer: {
      width: 80,
      height: 80,
      borderRadius: 40, // Gol (Circular) shape
      backgroundColor: theme.bgSecondary,
      marginBottom: theme.spacingSm,
      // Halki si shadow premium look ke liye
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 4,
      borderWidth: 2,
      borderColor: theme.bgCard, // White border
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