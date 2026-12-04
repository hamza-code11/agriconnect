import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Image, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createAllFarmersStyles } from "./all-farmers.styles";

// Zyada Farmers ka Data
const ALL_FARMERS = [
  { id: "1", name: "Ramesh Kumar", location: "Punjab", image: "https://i.pravatar.cc/150?img=11", isVerified: true },
  { id: "2", name: "Ali Ahmed", location: "Sindh", image: "https://i.pravatar.cc/150?img=12", isVerified: true },
  { id: "3", name: "Gurpreet Singh", location: "Punjab", image: "https://i.pravatar.cc/150?img=13", isVerified: false },
  { id: "4", name: "Suresh Patel", location: "KPK", image: "https://i.pravatar.cc/150?img=14", isVerified: true },
  { id: "5", name: "Bilal Khan", location: "Balochistan", image: "https://i.pravatar.cc/150?img=15", isVerified: false },
  { id: "6", name: "Hamza Ali", location: "Punjab", image: "https://i.pravatar.cc/150?img=16", isVerified: true },
];

export default function AllFarmersScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createAllFarmersStyles(theme), [theme]);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)" as never);
  };

  // Filter Logic
  const filteredFarmers = ALL_FARMERS.filter((farmer) =>
    farmer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    farmer.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderFarmerCard = ({ item }: { item: typeof ALL_FARMERS[0] }) => (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/(buyer)/farmer-profile?id=${item.id}` as never)}
    >
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
        {item.isVerified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark" size={10} color="#FFFFFF" />
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color={theme.textMuted} />
          <Text style={styles.locationText}>{item.location}</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={theme.textMuted} style={styles.arrowIcon} />
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>All Farmers</Text>
        <View style={styles.headerSide} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or location..."
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Main List */}
      <View style={{ flex: 1 }}>
        <FlatList
          data={filteredFarmers}
          keyExtractor={(item) => item.id}
          renderItem={renderFarmerCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          // 👇 FlatList ko ek mainCard ke andar wrap kiya hai
          ListHeaderComponent={<View style={styles.mainCard} />}
          ListFooterComponent={<View style={styles.mainCard} />}
          // Better approach to wrap:
          style={{ flexGrow: 0 }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="people-outline" size={48} color={theme.textMuted} />
              <Text style={styles.emptyText}>No farmers found.</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}