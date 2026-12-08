import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Image, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createCropsStyles } from "./crops.styles";

const CROP_CATEGORIES = [
  { id: "1", name: "Wheat", image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=200&auto=format&fit=crop", availableCount: 12 },
  { id: "2", name: "Rice", image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop", availableCount: 8 },
  { id: "3", name: "Cotton", image: "https://images.unsplash.com/photo-1596290027316-3c1a0e3d4c1e?q=80&w=200&auto=format&fit=crop", availableCount: 5 },
  { id: "4", name: "Sugarcane", image: "https://images.unsplash.com/photo-1594322800752-89e0efcc5c6f?q=80&w=200&auto=format&fit=crop", availableCount: 3 },
];

export default function CropsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropsStyles(theme), [theme]);
  const [searchQuery, setSearchQuery] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)" as never);
  };

  const filteredCategories = CROP_CATEGORIES.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderCategoryCard = ({ item }: { item: typeof CROP_CATEGORIES[0] }) => (
    <Pressable
      style={styles.categoryCard}
      onPress={() => router.push(`/(buyer)/crop-list?type=${item.name}` as never)}
    >
      <Image source={{ uri: item.image }} style={styles.categoryImage} resizeMode="cover" />
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categorySub}>{item.availableCount} listings available</Text>
        <View style={styles.viewBtn}>
          <Text style={styles.viewBtnText}>View All</Text>
          <Ionicons name="arrow-forward" size={12} color={theme.accentPrimary} />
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

      {/* Search Bar */}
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
    </SafeAreaView>
  );
}

