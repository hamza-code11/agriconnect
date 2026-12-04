import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/use-app-theme";
import { createMyOffersStyles } from "./my-offers.styles";

// Type (Status hata diya)
type Offer = {
  id: string;
  jobTitle: string;
  farmerName: string;
  location: string;
  offeredPrice: string;
  originalPrice: string;
  date: string;
};

// Mock Data (Status hata diya)
const MY_OFFERS: Offer[] = [
  {
    id: "1",
    jobTitle: "Wheat Harvesting",
    farmerName: "Ramesh Kumar",
    location: "Chak 45, Punjab",
    offeredPrice: "Rs. 1400 / day",
    originalPrice: "Rs. 1500 / day",
    date: "Sent 2h ago",
  },
  {
    id: "2",
    jobTitle: "Tractor Driving",
    farmerName: "Suresh Patel",
    location: "Village Khera",
    offeredPrice: "Rs. 2000 / day",
    originalPrice: "Rs. 2000 / day",
    date: "Sent 1d ago",
  },
  {
    id: "3",
    jobTitle: "Cotton Picking",
    farmerName: "Ali Ahmed",
    location: "Bhakkar Road",
    offeredPrice: "Rs. 900 / day",
    originalPrice: "Rs. 1000 / day",
    date: "Sent 3d ago",
  },
];

export default function MyOffersScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMyOffersStyles(theme), [theme]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(labour)/(tabs)" as never);
  };

  const renderOfferCard = ({ item }: { item: Offer }) => {
    return (
      <Pressable
        style={styles.card}
        onPress={() => router.push(`/(labour)/job-details?id=${item.id}` as never)}
      >
        <View style={styles.cardHeader}>
          <View style={styles.titleContainer}>
            <Text style={styles.jobTitle}>{item.jobTitle}</Text>
            <Text style={styles.farmerName}>By {item.farmerName}</Text>
          </View>
        </View>

        <View style={styles.detailsRow}>
          <View style={styles.detailItem}>
            <Ionicons name="location-outline" size={16} color={theme.textMuted} />
            <Text style={styles.detailText}>{item.location}</Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="time-outline" size={16} color={theme.textMuted} />
            <Text style={styles.detailText}>{item.date}</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.offerAmountContainer}>
            <Text style={styles.offerLabel}>Your Offer:</Text>
            <Text style={styles.offerAmount}>{item.offeredPrice}</Text>
          </View>
          <Text style={styles.originalPriceText}>
            Original: {item.originalPrice}
          </Text>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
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
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="document-text-outline" size={60} color={theme.textMuted} />
            <Text style={styles.emptyText}>
              You haven't sent any offers yet.{"\n"}Go to Jobs and send an offer!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}