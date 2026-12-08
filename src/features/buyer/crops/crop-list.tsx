import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Image, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createCropListStyles } from "./crop-list.styles";

// Mock Data
const RICE_LISTINGS = [
  {
    id: "r1",
    name: "Basmati Rice (Super)",
    farmer: { id: "f1", name: "Ramesh Kumar", image: "https://i.pravatar.cc/150?img=11" },
    quantity: "50 qtl",
    price: "3,000",
    unit: "qtl",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "r2",
    name: "Basmati Rice (Normal)",
    farmer: { id: "f2", name: "Ali Ahmed", image: "https://i.pravatar.cc/150?img=12" },
    quantity: "30 qtl",
    price: "2,800",
    unit: "qtl",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "r3",
    name: "IRRI Rice",
    farmer: { id: "f3", name: "Gurpreet Singh", image: "https://i.pravatar.cc/150?img=13" },
    quantity: "100 qtl",
    price: "2,200",
    unit: "qtl",
    image: "https://images.unsplash.com/photo-1596003906949-67221c37965c?q=80&w=200&auto=format&fit=crop",
  },
];

export default function CropListScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createCropListStyles(theme), [theme]);
  const { type } = useLocalSearchParams();
  
  // Search State
  const [searchQuery, setSearchQuery] = useState("");

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)/crops" as never);
  };

  const handleFarmerClick = (farmerId: string) => {
    router.push(`/(buyer)/farmer-profile?id=${farmerId}` as never);
  };

  // Search Filter
  const filteredListings = RICE_LISTINGS.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.farmer.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderCropCard = ({ item }: { item: typeof RICE_LISTINGS[0] }) => (
    <View style={styles.card}>
      
      {/* Top Row: Image, Info, Price */}
      <View style={styles.topRow}>
        <Image source={{ uri: item.image }} style={styles.cropImage} resizeMode="cover" />
        
        <View style={styles.cropInfo}>
          <Text style={styles.cropName}>{item.name}</Text>
          <Text style={styles.quantityText}>Qty: {item.quantity}</Text>
        </View>

        <View style={styles.rightCol}>
          <View style={styles.priceContainer}>
            <Text style={styles.cropPrice}>PKR {item.price}</Text>
            <Text style={styles.cropUnit}>per {item.unit}</Text>
          </View>
          
          <Pressable style={styles.offerBtn} onPress={() => console.log("Offer Clicked")}>
            <Text style={styles.offerBtnText}>Send Offer</Text>
          </Pressable>
        </View>
      </View>

      {/* 👇 Bottom Row: Farmer Info (Card ke andar) */}
      <Pressable style={styles.farmerRow} onPress={() => handleFarmerClick(item.farmer.id)}>
        <Image source={{ uri: item.farmer.image }} style={styles.farmerAvatar} />
        <Text style={styles.farmerName}>Sold by: {item.farmer.name}</Text>
        <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
      </Pressable>

    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>{type || "Crops"} Listings</Text>
        <View style={styles.headerSide} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.textMuted} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={`Search ${type || "crops"} or farmer...`}
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <FlatList
        data={filteredListings}
        keyExtractor={(item) => item.id}
        renderItem={renderCropCard}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={{ alignItems: "center", marginTop: 40 }}>
            <Text style={{ color: theme.textSecondary }}>No listings found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
