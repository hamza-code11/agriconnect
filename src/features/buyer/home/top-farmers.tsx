import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";

import type { Theme } from "@/constants/theme";
import { useAppTheme } from "@/hooks/use-app-theme";

const TOP_FARMERS = [
  { id: "1", name: "Ramesh Kumar", location: "Punjab", image: "https://i.pravatar.cc/150?img=11", isVerified: true },
  { id: "2", name: "Ali Ahmed", location: "Sindh", image: "https://i.pravatar.cc/150?img=12", isVerified: true },
  { id: "3", name: "Gurpreet Singh", location: "Punjab", image: "https://i.pravatar.cc/150?img=13", isVerified: false },
];

export default function TopFarmers() {
  const theme = useAppTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const renderFarmerItem = ({ item }: { item: typeof TOP_FARMERS[0] }) => (
    <Pressable
      style={styles.farmerItem}
      onPress={() => router.push(`/(buyer)/farmer-profile?id=${item.id}` as never)}
    >
      {/* Left Side: Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
        {item.isVerified && (
          <View style={styles.verifiedBadge}>
            <Ionicons name="checkmark" size={10} color="#FFFFFF" />
          </View>
        )}
      </View>

      {/* Middle: Name & Location */}
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={12} color={theme.textMuted} />
          <Text style={styles.locationText}>{item.location}</Text>
        </View>
      </View>

      {/* Right Side: Arrow Only (No Rating) */}
      <View style={styles.rightSection}>
        <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
      </View>
    </Pressable>
  );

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
          data={TOP_FARMERS}
          keyExtractor={(item) => item.id}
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
      borderWidth: 2,
      borderColor: theme.bgCard,
    },
    verifiedBadge: {
      position: "absolute",
      bottom: 0,
      right: 0,
      backgroundColor: "#1DA1F2",
      width: 14,
      height: 14,
      borderRadius: 7,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1.5,
      borderColor: theme.bgCard,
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



