import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createMyOffersStyles } from "./my-offers.styles";

// Type Define kiya
type OfferHistory = {
  id: string;
  price: string;
  time: string;
};

type OfferData = {
  id: string;
  crop: {
    name: string;
    type: string;
    quantity: string;
    image: string;
  };
  farmer: {
    name: string;
    image: string;
  };
  history: OfferHistory[]; // Ek se zyada offers
};

// Mock Data (Detailed)
const MY_OFFERS: OfferData[] = [
  {
    id: "o1",
    crop: {
      name: "Wheat",
      type: "Grain",
      quantity: "50 qtl",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=200&auto=format&fit=crop",
    },
    farmer: {
      name: "Ramesh Kumar",
      image: "https://i.pravatar.cc/150?img=11",
    },
    history: [
      { id: "h1", price: "2,000", time: "Today, 10:30 AM" },
      { id: "h2", price: "2,100", time: "Yesterday, 4:00 PM" },
      { id: "h3", price: "2,150", time: "2 days ago" },
    ],
  },
  {
    id: "o2",
    crop: {
      name: "Cotton",
      type: "Fiber",
      quantity: "20 qtl",
      image: "https://images.unsplash.com/photo-1596290027316-3c1a0e3d4c1e?q=80&w=200&auto=format&fit=crop",
    },
    farmer: {
      name: "Gurpreet Singh",
      image: "https://i.pravatar.cc/150?img=13",
    },
    history: [
      { id: "h4", price: "7,000", time: "1 day ago" },
    ],
  },
  {
    id: "o3",
    crop: {
      name: "Rice",
      type: "Grain",
      quantity: "30 qtl",
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=200&auto=format&fit=crop",
    },
    farmer: {
      name: "Ali Ahmed",
      image: "https://i.pravatar.cc/150?img=12",
    },
    history: [
      { id: "h5", price: "2,600", time: "3 days ago" },
      { id: "h6", price: "2,700", time: "4 days ago" },
    ],
  },
];

export default function BuyerMyOffersScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyOffersStyles(theme), [theme]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/(tabs)" as never);
  };

  const renderOfferCard = ({ item }: { item: OfferData }) => (
    <View style={styles.card}>
      
      {/* 1. Crop Info Header */}
      <View style={styles.cropHeader}>
        <Image source={{ uri: item.crop.image }} style={styles.cropImage} />
        <View style={styles.cropInfoCol}>
          <Text style={styles.cropName}>{item.crop.name}</Text>
          <View style={styles.cropMetaRow}>
            <View style={styles.cropTypeBadge}>
              <Text style={styles.cropTypeText}>{item.crop.type}</Text>
            </View>
            <Text style={styles.cropQty}>Qty: {item.crop.quantity}</Text>
          </View>
        </View>
      </View>

      {/* 2. Farmer Info */}
      <View style={styles.farmerRow}>
        <Image source={{ uri: item.farmer.image }} style={styles.farmerImage} />
        <Text style={styles.farmerLabel}>Offered to:</Text>
        <Text style={styles.farmerName}>{item.farmer.name}</Text>
      </View>

      {/* 3. Offer History */}
      <Text style={styles.historyTitle}>Offer History ({item.history.length})</Text>
      
      <View style={styles.historyList}>
        {item.history.map((offer, index) => (
          <View key={offer.id} style={styles.historyItem}>
            <View style={styles.historyLeft}>
              {/* Number Badge (1, 2, 3) */}
              <View style={styles.offerNumBadge}>
                <Text style={styles.offerNumText}>{index + 1}</Text>
              </View>
              <Text style={styles.timeText}>{offer.time}</Text>
            </View>
            <Text style={styles.priceText}>PKR {offer.price}</Text>
          </View>
        ))}
      </View>

    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Offers</Text>
        <View style={styles.headerSide} />
      </View>

      <FlatList
        data={MY_OFFERS}
        keyExtractor={(item) => item.id}
        renderItem={renderOfferCard}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="document-text-outline" size={30} color={theme.accentPrimary} />
            </View>
            <Text style={styles.emptyTitle}>No offers sent yet</Text>
            <Text style={styles.emptyText}>
              Offers you send to farmers will appear here.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

