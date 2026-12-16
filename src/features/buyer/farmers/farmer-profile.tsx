// src/features/buyer/farmers/farmer-profile.tsx
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Linking,
    Pressable,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AppImage from "@/components/ui/app-image";
import { useAppTheme } from "@/hooks/use-app-theme";
import { usePublicSellCrops } from "@/hooks/usePublicSellCrops";
import { createFarmerProfileStyles } from "./farmer-profile.styles";

export default function FarmerProfileScreen() {
  const theme = useAppTheme();
  const styles = useMemo(() => createFarmerProfileStyles(theme), [theme]);

  const { id } = useLocalSearchParams<{ id?: string }>();
  const farmerId = Number(id);

  const { crops, isLoading, error, refetch } = usePublicSellCrops();

  // Filter: this farmer's open listings
  const farmerCrops = useMemo(
    () =>
      crops.filter(
        (c) => c.farmer?.id === farmerId && c.status === "open"
      ),
    [crops, farmerId]
  );

  // Farmer info from first crop's embedded farmer block
  const farmer = useMemo(() => {
    const first = farmerCrops[0] ?? crops.find((c) => c.farmer?.id === farmerId);
    return first?.farmer ?? null;
  }, [farmerCrops, crops, farmerId]);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace("/(buyer)/all-farmers" as never);
  };

  const handleCall = () => {
    if (!farmer?.phone) return;
    Linking.openURL(`tel:${farmer.phone.replace(/\s+/g, "")}`);
  };

  const handleMsg = () => {
    if (!farmer?.phone) return;
    Linking.openURL(`sms:${farmer.phone.replace(/\s+/g, "")}`);
  };

  const handleCropClick = (cropId: number) => {
    router.push(`/(buyer)/crop-detail?id=${cropId}` as never);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.screen, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color={theme.accentPrimary} />
      </SafeAreaView>
    );
  }

  if (error || !farmer) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24, gap: 12 }}>
          <Text style={{ fontSize: 18, fontFamily: theme.bold, color: theme.textPrimary }}>
            Farmer not found!
          </Text>
          <Pressable onPress={() => refetch()}>
            <Text style={{ color: theme.accentPrimary, fontFamily: theme.bold }}>Retry</Text>
          </Pressable>
          <Pressable onPress={handleBack}>
            <Text style={{ color: theme.accentPrimary, fontFamily: theme.medium }}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const renderCropCard = ({ item }: { item: typeof farmerCrops[number] }) => (
    <View style={styles.cropCard}>
      <Pressable
        style={{ flexDirection: "row", alignItems: "center", flex: 1 }}
        onPress={() => handleCropClick(item.id)}
      >
        <AppImage
          src={item.image}
          style={styles.cropImage}
          fallbackText={item.crop_name?.charAt(0) || "?"}
        />

        <View style={styles.cropInfo}>
          <Text style={styles.cropName} numberOfLines={1}>
            {item.crop_name}
          </Text>
          <Text style={styles.cropType}>{item.crop_type}</Text>
          <Text style={styles.quantityText}>Quantity: {item.quantity}</Text>
          {item.negotiable && (
            <View
              style={{
                alignSelf: "flex-start",
                marginTop: 4,
                paddingHorizontal: 6,
                paddingVertical: 2,
                borderRadius: 6,
                backgroundColor: theme.successLight,
              }}
            >
              <Text style={{ fontSize: 10, color: theme.success, fontFamily: theme.semiBold }}>
                Negotiable
              </Text>
            </View>
          )}
        </View>

        <View style={styles.rightCol}>
          <Text style={styles.cropPrice}>
            PKR {Number(item.expected_price).toLocaleString()}
          </Text>
          <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
        </View>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.headerSide} onPress={handleBack} hitSlop={8}>
          <Ionicons name="arrow-back" size={22} color={theme.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Farmer Profile</Text>
        <View style={styles.headerSide} />
      </View>

      <FlatList
        data={farmerCrops}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderCropCard}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListHeaderComponent={
          <>
            {/* Farmer Info Card */}
            <View style={styles.profileCard}>
              <AppImage
                src={farmer.avatar}
                style={styles.avatar}
                fallbackText={farmer.name?.charAt(0) || "?"}
              />
              <View style={styles.infoCol}>
                <Text style={styles.farmerName}>{farmer.name}</Text>
                <View style={styles.locationRow}>
                  <Ionicons name="call-outline" size={14} color={theme.textMuted} />
                  <Text style={styles.locationText}>{farmer.phone}</Text>
                </View>

                <View style={styles.actionBtnsRow}>
                  <Pressable style={styles.actionBtn} onPress={handleCall}>
                    <Ionicons name="call" size={14} color="#FFFFFF" />
                    <Text style={styles.actionBtnText}>Call</Text>
                  </Pressable>
                  <Pressable style={styles.actionBtn} onPress={handleMsg}>
                    <Ionicons name="chatbubble" size={14} color="#FFFFFF" />
                    <Text style={styles.actionBtnText}>Message</Text>
                  </Pressable>
                </View>
              </View>
            </View>

            <Text style={styles.sectionTitle}>
              Listed Crops ({farmerCrops.length})
            </Text>
          </>
        }
        ListEmptyComponent={
          <View style={{ alignItems: "center", marginTop: 40, gap: 8 }}>
            <Ionicons name="leaf-outline" size={48} color={theme.textMuted} />
            <Text style={{ color: theme.textSecondary, fontFamily: theme.medium }}>
              No open listings from this farmer.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
