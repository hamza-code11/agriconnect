// src/features/farmer/sell-crop/my-sell-crops.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { centralSellCrops } from "@/data/mockSellCrops";
import { useAppTheme } from "@/hooks/use-app-theme";
import { createMySellCropsStyles } from "./my-sell-crops.styles";

export default function MySellCropsScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createMySellCropsStyles(theme), [theme]);
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRefreshKey((prev) => prev + 1);
    }, [])
  );

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(farmer)" as never);
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>My Listed Crops</Text>
        <View style={styles.headerSide} />
      </View>

      <FlatList
        data={centralSellCrops}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable 
            style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
            onPress={() => router.push(`/sell-crop-details?id=${item.id}`)}
          >
            <View style={styles.cardRow}>
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
              </View>

              <View style={styles.detailsCol}>
                {/* 👇 EDIT ICON ADDED HERE 👇 */}
                <View style={styles.topRow}>
                  <Text style={styles.cropName} numberOfLines={1}>{item.cropName}</Text>
                  
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View style={[styles.statusBadge, item.status === "Open" ? styles.badgeOpen : styles.badgeClosed]}>
                      <Text style={[styles.statusText, item.status === "Open" ? styles.textOpen : styles.textClosed]}>
                        {item.status}
                      </Text>
                    </View>
                    <Pressable 
                      hitSlop={10}
                      onPress={(e) => {
                        e.stopPropagation(); // Taake card ka main click na chale
                        router.push(`/edit-sell-crop?id=${item.id}`);
                      }}
                    >
                      <Ionicons name="pencil" size={16} color={theme.accentPrimary} />
                    </Pressable>
                  </View>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons name="leaf-outline" size={12} color={theme.textSecondary} />
                  <Text style={styles.infoText}>{item.cropType}</Text>
                </View>

                <View style={styles.infoRow}>
                  <Ionicons name="scale-outline" size={12} color={theme.textSecondary} />
                  <Text style={styles.infoText}>{item.quantity}</Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.priceText}>PKR {item.expectedPrice}</Text>
                  <Text style={styles.priceUnit}>/ Maund</Text>
                </View>
              </View>
            </View>

            <View style={styles.cardFooter}>
              <Text style={styles.postedOn}>{item.postedOn}</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <View style={styles.offerCountBadge}>
                  <Ionicons name="pricetags-outline" size={12} color={theme.accentPrimary} />
                  <Text style={styles.offerCountText}>{item.offers.length} Offers</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
              </View>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="leaf-outline" size={30} color={theme.accentPrimary} />
            </View>
            <Text style={styles.emptyTitle}>No crops listed yet</Text>
            <Text style={styles.emptyText}>
              List your crop for sale to receive offers from buyers.
            </Text>
          </View>
        }
      />

      <View style={styles.footer}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => router.push("/add-sell-crop")} 
        >
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text style={styles.buttonText}>List New Crop</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}